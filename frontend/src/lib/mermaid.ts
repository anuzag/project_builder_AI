export function sanitizeMermaid(chart: string): string {
  let cleaned = chart;
  
  // 1. Wrap unquoted labels containing parentheses or spaces in double quotes
  cleaned = cleaned.replace(/([a-zA-Z0-9_-]+)\[([^\]\n"]*[\(\)][^\]\n"]*)\]/g, '$1["$2"]');
  cleaned = cleaned.replace(/([a-zA-Z0-9_-]+)\(([^)\n"]*[\(\)][^)\n"]*)\)/g, '$1("$2")');
  
  // 2. Fix spaces inside arrow syntax like - -> or -- >
  cleaned = cleaned.replace(/-\s+->/g, '-->');
  cleaned = cleaned.replace(/-\s+>/g, '->');
  cleaned = cleaned.replace(/--\s+>/g, '-->');
  
  return cleaned;
}
