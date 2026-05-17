"use client";

import React, { useState, useEffect, useRef } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import BulletList from "@tiptap/extension-bullet-list";
import OrderedList from "@tiptap/extension-ordered-list";
import Heading from "@tiptap/extension-heading";
import Paragraph from "@tiptap/extension-paragraph";
import Link from "@tiptap/extension-link";
import TextStyle from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import Image from "@tiptap/extension-image";
import Table from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import { compressImage } from "../utils/imageCompressor";
import { 
  Bold, 
  Italic, 
  Heading1, 
  Heading2, 
  Heading3, 
  List, 
  ListOrdered, 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  AlignJustify,
  Link2,
  Unlink,
  Image as ImageIcon,
  Upload,
  Grid,
  PlusSquare,
  MinusSquare,
  Trash2,
  Palette
} from "lucide-react";

// Custom Heading with inline styles
const CustomHeading = Heading.extend({
  addAttributes() {
    return {
      level: { default: 1 },
      style: {
        default: null,
        renderHTML: (attrs) => ({ style: attrs.style }),
        parseHTML: (el) => ({ style: el.getAttribute("style") }),
      },
    };
  },
  renderHTML({ node, HTMLAttributes }) {
    const { level } = node.attrs;
    const tag = `h${level}`;
    return [tag, HTMLAttributes, 0];
  },
});

const CustomParagraph = Paragraph.extend({
  renderHTML() {
    return ["p", { style: "margin: 0.75rem 0;" }, 0];
  },
});

const CustomBulletList = BulletList.extend({
  renderHTML() {
    return [
      "ul",
      {
        style:
          "list-style-type: disc; margin-left: 1.5rem; margin-top: 0.5rem; margin-bottom: 0.5rem; padding-left: 1.5rem;",
      },
      0,
    ];
  },
});

const CustomOrderedList = OrderedList.extend({
  renderHTML() {
    return [
      "ol",
      {
        style:
          "list-style-type: decimal; margin-left: 1.5rem; margin-top: 0.5rem; margin-bottom: 0.5rem; padding-left: 1.5rem;",
      },
      0,
    ];
  },
});

const COLOR_PALETTE = [
  { name: "Black", value: "#000000" },
  { name: "Gray", value: "#6b7280" },
  { name: "Blue", value: "#3b82f6" },
  { name: "Red", value: "#ef4444" },
  { name: "Green", value: "#10b981" },
  { name: "Yellow", value: "#f59e0b" },
  { name: "Purple", value: "#8b5cf6" },
  { name: "Pink", value: "#ec4899" },
];

/**
 * BasicEditor — Premium Rich text editor powered by Tiptap
 * Supports: Bold, Italic, Headings, Lists, Alignments, Links, Text Colors, Tables, and Images.
 *
 * @param {{ value?: string, onChange: (html: string) => void }} props
 *
 * @example
 * <BasicEditor value={content} onChange={setContent} />
 */
export default function BasicEditor({ value = "", onChange }) {
  const [mounted, setMounted] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const colorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    
    const handleClickOutside = (e: MouseEvent) => {
      if (colorRef.current && !colorRef.current.contains(e.target as Node)) {
        setShowColorPicker(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bulletList: false,
        orderedList: false,
        heading: false,
        paragraph: false,
      }),
      CustomHeading,
      CustomParagraph,
      CustomBulletList,
      CustomOrderedList,
      TextAlign.configure({
        types: ["heading", "paragraph", "bulletList", "orderedList"],
        alignments: ["left", "center", "right", "justify"],
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          style: "color: #2563eb; text-decoration: underline; cursor: pointer;",
        },
      }),
      TextStyle,
      Color,
      Image.configure({
        HTMLAttributes: {
          style: "max-width: 100%; height: auto; border-radius: 12px; margin: 16px 0; display: block; box-shadow: 0 4px 12px rgba(0,0,0,0.05);",
        },
      }),
      Table.configure({
        resizable: true,
        HTMLAttributes: {
          style: "border-collapse: collapse; table-layout: fixed; width: 100%; margin: 16px 0; border: 1px solid #e5e7eb;",
        },
      }),
      TableRow,
      TableHeader.configure({
        HTMLAttributes: {
          style: "border: 1px solid #e5e7eb; padding: 10px; background: #f9fafb; font-weight: 600; text-align: left;",
        },
      }),
      TableCell.configure({
        HTMLAttributes: {
          style: "border: 1px solid #e5e7eb; padding: 10px;",
        },
      }),
    ],
    content: value,
    editorProps: {
      attributes: {
        style:
          "font-family:Inter, sans-serif; font-size:15px; line-height:1.6; border:1px solid #e5e7eb; border-top: none; border-bottom-left-radius:12px; border-bottom-right-radius:12px; padding:16px; min-height:250px; background:#fff; outline:none; color: #374151;",
      },
    },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  useEffect(() => {
    if (editor && value && !editor.isActive("doc") && editor.getHTML() !== value) {
      editor.commands.setContent(value);
    }
  }, [value, editor]);

  if (!mounted || !editor) return null;

  const toggleLink = () => {
    if (editor.isActive("link")) {
      editor.chain().focus().unsetLink().run();
      return;
    }
    const url = window.prompt("Enter hypertext link URL:");
    if (url) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  };

  const insertImage = () => {
    const url = window.prompt("Enter image URL:");
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      // Compress the image before uploading/embedding
      const compressedFile = await compressImage(file, { maxWidth: 1200, quality: 0.8 });
      
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64Url = event.target?.result as string;
        if (base64Url) {
          editor.chain().focus().setImage({ src: base64Url }).run();
        }
      };
      reader.readAsDataURL(compressedFile);
    } catch (err) {
      console.error("Image compression/embedding failed:", err);
    }
  };

  const insertTable = () => {
    editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
  };

  const setHeading = (level) => {
    const styles = {
      1: "font-size:28px; font-weight:700; margin:0.75rem 0; color: #111827;",
      2: "font-size:22px; font-weight:600; margin:0.75rem 0; color: #1f2937;",
      3: "font-size:18px; font-weight:600; margin:0.5rem 0; color: #374151;",
    };
    editor.chain().focus().toggleHeading({ level, style: styles[level] }).run();
  };

  const Btn = (icon: React.ReactNode, title: string, fn: () => void, active = false) => (
    <button
      type="button"
      onClick={fn}
      title={title}
      className={`p-2 rounded-lg transition-all active:scale-95 flex items-center justify-center border-none cursor-pointer ${
        active 
          ? "bg-blue-50 text-blue-600 font-bold" 
          : "bg-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-900"
      }`}
    >
      {icon}
    </button>
  );

  return (
    <div className="flex flex-col rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md hover:border-gray-300 transition-all">
      {/* Dynamic Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-3 bg-gray-50/80 backdrop-blur-md border-b border-gray-200/60">
        
        {/* Style Group */}
        <div className="flex items-center gap-1 border-r border-gray-200 pr-2 mr-1">
          {Btn(<Bold size={16} />, "Bold", () => editor.chain().focus().toggleBold().run(), editor.isActive("bold"))}
          {Btn(<Italic size={16} />, "Italic", () => editor.chain().focus().toggleItalic().run(), editor.isActive("italic"))}
          
          {/* Colors */}
          <div ref={colorRef} className="relative">
            <button
              type="button"
              onClick={() => setShowColorPicker(!showColorPicker)}
              title="Text Color"
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-all flex items-center gap-1 cursor-pointer border-none bg-transparent"
            >
              <Palette size={16} />
            </button>
            {showColorPicker && (
              <div className="absolute left-0 mt-2 p-2 bg-white rounded-xl shadow-lg border border-gray-100 z-50 flex gap-1.5 grid grid-cols-4 w-32 origin-top-left animate-in fade-in zoom-in-95 duration-100">
                {COLOR_PALETTE.map((color) => (
                  <button
                    key={color.value}
                    type="button"
                    title={color.name}
                    onClick={() => {
                      editor.chain().focus().setColor(color.value).run();
                      setShowColorPicker(false);
                    }}
                    className="w-5 h-5 rounded-full border border-gray-200/80 cursor-pointer transition-transform hover:scale-110 active:scale-95"
                    style={{ backgroundColor: color.value }}
                  />
                ))}
                <button
                  type="button"
                  title="Clear Color"
                  onClick={() => {
                    editor.chain().focus().unsetColor().run();
                    setShowColorPicker(false);
                  }}
                  className="col-span-4 text-[10px] py-1 bg-gray-50 text-gray-600 font-semibold rounded-md border border-gray-100 cursor-pointer hover:bg-gray-100 transition-colors"
                >
                  Clear Color
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Layout & Headings */}
        <div className="flex items-center gap-1 border-r border-gray-200 pr-2 mr-1">
          {Btn(<Heading1 size={16} />, "Heading 1", () => setHeading(1), editor.isActive("heading", { level: 1 }))}
          {Btn(<Heading2 size={16} />, "Heading 2", () => setHeading(2), editor.isActive("heading", { level: 2 }))}
          {Btn(<Heading3 size={16} />, "Heading 3", () => setHeading(3), editor.isActive("heading", { level: 3 }))}
        </div>

        {/* Lists */}
        <div className="flex items-center gap-1 border-r border-gray-200 pr-2 mr-1">
          {Btn(<List size={16} />, "Bullet List", () => editor.chain().focus().toggleBulletList().run(), editor.isActive("bulletList"))}
          {Btn(<ListOrdered size={16} />, "Ordered List", () => editor.chain().focus().toggleOrderedList().run(), editor.isActive("orderedList"))}
        </div>

        {/* Alignments */}
        <div className="flex items-center gap-1 border-r border-gray-200 pr-2 mr-1">
          {Btn(<AlignLeft size={16} />, "Align Left", () => editor.chain().focus().setTextAlign("left").run(), editor.isActive({ textAlign: "left" }))}
          {Btn(<AlignCenter size={16} />, "Align Center", () => editor.chain().focus().setTextAlign("center").run(), editor.isActive({ textAlign: "center" }))}
          {Btn(<AlignRight size={16} />, "Align Right", () => editor.chain().focus().setTextAlign("right").run(), editor.isActive({ textAlign: "right" }))}
          {Btn(<AlignJustify size={16} />, "Align Justify", () => editor.chain().focus().setTextAlign("justify").run(), editor.isActive({ textAlign: "justify" }))}
        </div>

        {/* Hyperlink, Tables & Media */}
        <div className="flex items-center gap-1">
          {Btn(<Link2 size={16} />, "Insert Link", toggleLink, editor.isActive("link"))}
          {editor.isActive("link") && Btn(<Unlink size={16} />, "Remove Link", () => editor.chain().focus().unsetLink().run())}
          
          {Btn(<ImageIcon size={16} />, "Insert Image URL", insertImage)}
          
          {/* File Upload Image */}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageUpload} 
            accept="image/*" 
            className="hidden" 
          />
          {Btn(<Upload size={16} />, "Upload Local Image (Compressed)", () => fileInputRef.current?.click())}
          
          {Btn(<Grid size={16} />, "Insert 3x3 Table", insertTable, editor.isActive("table"))}
        </div>

        {/* Active Table Operations (Smartly appears when cursor is inside a table) */}
        {editor.isActive("table") && (
          <div className="flex items-center gap-1 ml-auto bg-blue-50/50 px-2 py-1 rounded-xl border border-blue-100/60 animate-in slide-in-from-right duration-200">
            <span className="text-[10px] uppercase font-bold tracking-wider text-blue-700 mr-1.5">Table Actions:</span>
            {Btn(<PlusSquare size={14} />, "Insert Row After", () => editor.chain().focus().addRowAfter().run())}
            {Btn(<PlusSquare size={14} className="rotate-90" />, "Insert Column After", () => editor.chain().focus().addColumnAfter().run())}
            {Btn(<MinusSquare size={14} />, "Delete Row", () => editor.chain().focus().deleteRow().run())}
            {Btn(<MinusSquare size={14} className="rotate-90" />, "Delete Column", () => editor.chain().focus().deleteColumn().run())}
            {Btn(<Trash2 size={14} className="text-red-500" />, "Delete Table", () => editor.chain().focus().deleteTable().run())}
          </div>
        )}

      </div>

      {/* Editor Content Area */}
      <EditorContent editor={editor} className="prose max-w-none prose-blue" />
    </div>
  );
}
