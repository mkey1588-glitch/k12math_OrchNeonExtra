import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTexProps {
  tex: string;
  display?: boolean;
  className?: string;
}

export const MathTex: React.FC<MathTexProps> = ({ tex, display = false, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return tex;
    }
  }, [tex, display]);

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

/**
 * Renders mixed prose containing inline $...$ LaTeX segments cleanly with KaTeX,
 * while ignoring currency patterns like "$10", "$4.25", "$200k" safely.
 */
export const RichMathText: React.FC<{ text: string; className?: string }> = ({
  text,
  className = '',
}) => {
  const parts = useMemo(() => {
    const tokens: { kind: 'text' | 'math'; value: string }[] = [];
    let i = 0;
    let buf = '';
    while (i < text.length) {
      if (text[i] === '$') {
        const nextChar = text[i + 1] ?? '';
        // If followed by space or currency like $100 without a matching closing $, treat carefully
        const closeIdx = text.indexOf('$', i + 1);
        const segment = closeIdx !== -1 ? text.slice(i + 1, closeIdx) : '';
        const looksLikeCurrencyPair =
          closeIdx !== -1 &&
          /^\d/.test(nextChar) &&
          /\s/.test(segment) &&
          !/[\\^_{}=<>+\-*/]/.test(segment);

        if (closeIdx !== -1 && segment.length > 0 && !looksLikeCurrencyPair) {
          if (buf) tokens.push({ kind: 'text', value: buf });
          tokens.push({ kind: 'math', value: segment });
          buf = '';
          i = closeIdx + 1;
          continue;
        }
      }
      buf += text[i];
      i++;
    }
    if (buf) tokens.push({ kind: 'text', value: buf });
    return tokens;
  }, [text]);

  return (
    <span className={className}>
      {parts.map((part, idx) =>
        part.kind === 'math' ? (
          <MathTex key={idx} tex={part.value} className="mx-0.5 inline-block align-baseline" />
        ) : (
          <React.Fragment key={idx}>
            {part.value.split(/(\*\*[^*]+\*\*)/g).map((seg, sIdx) =>
              seg.startsWith('**') && seg.endsWith('**') ? (
                <strong key={sIdx} className="font-semibold text-white">
                  {seg.slice(2, -2)}
                </strong>
              ) : (
                <React.Fragment key={sIdx}>{seg}</React.Fragment>
              )
            )}
          </React.Fragment>
        )
      )}
    </span>
  );
};
