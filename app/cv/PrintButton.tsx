"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print font-mono lowercase link-underline cursor-pointer text-left"
    >
      [ download pdf ]
    </button>
  );
}
