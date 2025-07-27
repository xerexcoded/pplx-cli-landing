import { createHighlighter, type Highlighter, type BundledLanguage, type BundledTheme } from 'shiki';

let highlighter: Highlighter | null = null;

// Initialize the highlighter with commonly used languages and themes
export async function initHighlighter(): Promise<Highlighter> {
  if (highlighter) {
    return highlighter;
  }

  highlighter = await createHighlighter({
    themes: ['github-light', 'github-dark'],
    langs: ['bash', 'shell', 'python', 'javascript', 'typescript', 'json', 'yaml', 'markdown']
  });

  return highlighter;
}

// Highlight code with the specified language and theme
export async function highlightCode(
  code: string,
  language: BundledLanguage = 'bash',
  theme: BundledTheme = 'github-dark'
): Promise<string> {
  const hl = await initHighlighter();
  
  try {
    return hl.codeToHtml(code, {
      lang: language,
      theme: theme,
      transformers: [
        {
          pre(node) {
            // Add custom classes to the pre element for terminal styling
            node.properties.class = [
              'shiki',
              'bg-gray-900',
              'text-gray-100',
              'rounded-b-lg',
              'p-6',
              'overflow-x-auto',
              'text-sm',
              'font-mono',
              'leading-relaxed'
            ].join(' ');
          },
          code(node) {
            // Add custom classes to the code element
            node.properties.class = 'block';
          }
        }
      ]
    });
  } catch (error) {
    console.warn(`Failed to highlight code with language "${language}":`, error);
    // Fallback to plain text with basic styling
    return `<pre class="shiki terminal-style bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm font-mono leading-relaxed"><code class="block">${escapeHtml(code)}</code></pre>`;
  }
}

// Escape HTML characters for safe rendering
function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Get available languages
export function getAvailableLanguages(): BundledLanguage[] {
  return ['bash', 'shell', 'python', 'javascript', 'typescript', 'json', 'yaml', 'markdown'];
}

// Get available themes
export function getAvailableThemes(): BundledTheme[] {
  return ['github-light', 'github-dark'];
}