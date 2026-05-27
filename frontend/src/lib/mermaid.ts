export function sanitizeMermaid(chart: string): string {
  let cleaned = chart;
  
  // 1. Wrap unquoted labels containing parentheses or spaces in double quotes
  cleaned = cleaned.replace(/([a-zA-Z0-9_-]+)\[([^\]\n"]*[\(\)][^\]\n"]*)\]/g, '$1["$2"]');
  cleaned = cleaned.replace(/([a-zA-Z0-9_-]+)\(([^)\n"]*[\(\)][^)\n"]*)\)/g, '$1("$2")');
  
  // 2. Fix spaces inside arrow syntax like - -> or -- >
  cleaned = cleaned.replace(/-\s+->/g, '-->');
  cleaned = cleaned.replace(/-\s+>/g, '->');
  cleaned = cleaned.replace(/--\s+>/g, '-->');
  
  // 3. Fix sequence diagram actors/participants without quotes
  cleaned = cleaned.replace(/^(.*?)(actor|participant)\s+([a-zA-Z0-9_-]+)\s+as\s+(?!")(.+)$/gm, (match, prefix, type, id, alias) => {
    return `${prefix}${type} ${id} as "${alias.trim()}"`;
  });
  
  return cleaned;
}
