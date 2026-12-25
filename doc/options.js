const { default: CodeEditor } = _ReactCodeEditor;
const { useState } = React;

const tsCode = `// 统计各部门本月入职人数
interface Employee { name: string; department: string; entryDate: string }

export const countHiredByDepartment=(list:Employee[],month:string)=>list
.filter(({entryDate})=>entryDate.startsWith(month))
.reduce<Record<string,number>>((result,{department})=>({...result,[department]:(result[department]||0)+1}),{});
`;

const OptionsExample = () => {
  const [dark, setDark] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [formatActionOpen, setFormatActionOpen] = useState(true);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
        <label>
          <input type="checkbox" checked={dark} onChange={e => setDark(e.target.checked)} /> 暗色主题
        </label>
        <label>
          <input type="checkbox" checked={readOnly} onChange={e => setReadOnly(e.target.checked)} /> 只读（自动隐藏格式化浮层）
        </label>
        <label>
          <input type="checkbox" checked={formatActionOpen} onChange={e => setFormatActionOpen(e.target.checked)} /> 显示格式化浮层
        </label>
      </div>
      <CodeEditor
        height={220}
        defaultLanguage="typescript"
        defaultValue={tsCode}
        theme={dark ? 'vs-dark' : 'light'}
        formatActionOpen={formatActionOpen}
        loading={<span style={{ color: '#888' }}>编辑器加载中...</span>}
        options={{
          readOnly,
          fontSize: 14,
          wordWrap: 'on',
          minimap: { enabled: false },
          scrollBeyondLastLine: false
        }}
      />
    </div>
  );
};

render(<OptionsExample />);
