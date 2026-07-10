"use client";

interface CommentBoxProps {
  value: string;
  onChange: (value: string) => void;
}

export function CommentBox({ value, onChange }: CommentBoxProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor="comment" className="text-sm font-medium text-gray-700">
        Comments
      </label>
      <textarea
        id="comment"
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="What worked, what didn't, and why — e.g. authenticity of the setting, clarity of the health message…"
        className="w-full resize-y rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 shadow-sm outline-none transition-colors placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
      />
    </div>
  );
}
