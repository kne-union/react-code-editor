const { default: CodeEditor } = _ReactCodeEditor;
const { useRef, useState } = React;

const templates = {
  interview: '{"title":"面试邀约","receiver":"王芳","time":"2026-11-05 14:00","location":"上海市徐汇区漕河泾开发区 A 座 8 楼","interviewer":["赵磊","陈静"]}',
  offer: '{"title":"录用通知","receiver":"张伟","position":"Java 开发工程师","entryDate":"2026-11-16","probationMonths":3}'
};

const buttonStyle = {
  padding: '4px 12px',
  border: '1px solid #d9d9d9',
  borderRadius: 4,
  background: '#fff',
  cursor: 'pointer'
};

const RefExample = () => {
  const editorRef = useRef(null);
  const [output, setOutput] = useState('');
  const [tip, setTip] = useState('');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <button type="button" style={buttonStyle} onClick={() => editorRef.current.setValue(templates.interview)}>
          载入面试邀约
        </button>
        <button type="button" style={buttonStyle} onClick={() => editorRef.current.setValue(templates.offer)}>
          载入录用通知
        </button>
        <button
          type="button"
          style={buttonStyle}
          onClick={async () => {
            const formatted = await editorRef.current.format();
            setTip(formatted ? '已格式化' : '当前语言暂不支持格式化');
          }}>
          调用 format()
        </button>
        <button
          type="button"
          style={buttonStyle}
          onClick={() => {
            try {
              setOutput(JSON.stringify(JSON.parse(editorRef.current.getValue())));
              setTip('');
            } catch (e) {
              setTip('内容不是合法的 JSON');
            }
          }}>
          读取并压缩 getValue()
        </button>
        <button
          type="button"
          style={buttonStyle}
          onClick={() => {
            const editor = editorRef.current.getEditor();
            editor.setSelection(editor.getModel().getFullModelRange());
            editor.focus();
          }}>
          getEditor() 全选
        </button>
      </div>
      {tip && <span style={{ color: '#d48806', fontSize: 12 }}>{tip}</span>}
      <CodeEditor ref={editorRef} height={240} defaultLanguage="json" defaultValue={templates.interview} formatActionOpen={false} />
      {output && <pre style={{ margin: 0, padding: 8, background: '#f5f5f5', borderRadius: 4 }}>{output}</pre>}
    </div>
  );
};

render(<RefExample />);
