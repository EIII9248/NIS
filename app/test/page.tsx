'use client';

import { useState } from 'react';

export default function TestPage() {
  const [testInput, setTestInput] = useState('');

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">测试输入框</h1>
      <input
        type="text"
        value={testInput}
        onChange={(e) => setTestInput(e.target.value)}
        placeholder="在这里输入测试"
        className="border border-gray-300 rounded px-3 py-2 w-full max-w-md"
      />
      <p className="mt-4">当前值: {testInput}</p>
    </div>
  );
} 