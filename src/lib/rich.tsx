import { Fragment, type ReactNode } from 'react';

/** Converte **negrito** e `código` em elementos React (sem HTML injetado). */
function inline(s: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|`([^`]+)`/g;
  let last = 0;
  let k = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    out.push(m[1] !== undefined ? <strong key={k++}>{m[1]}</strong> : <code key={k++}>{m[2]}</code>);
    last = re.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

export function Inline({ text }: { text: string }) {
  return <>{inline(text)}</>;
}

/** Parágrafos separados por linha em branco; linhas começadas por "- " viram lista. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n\n+/).map((block, bi) => {
        const nodes: ReactNode[] = [];
        let list: string[] = [];
        const flush = () => {
          if (list.length) {
            nodes.push(
              <ul key={`u${nodes.length}`}>
                {list.map((x, i) => (
                  <li key={i}>{inline(x)}</li>
                ))}
              </ul>,
            );
            list = [];
          }
        };
        for (const line of block.split('\n')) {
          if (line.startsWith('- ')) list.push(line.slice(2));
          else {
            flush();
            nodes.push(<p key={`p${nodes.length}`}>{inline(line)}</p>);
          }
        }
        flush();
        return <Fragment key={bi}>{nodes}</Fragment>;
      })}
    </>
  );
}
