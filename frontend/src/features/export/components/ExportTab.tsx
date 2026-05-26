import { Button } from '@/components/ui/button'
import { Download, FileJson, FileText, CheckCircle2 } from 'lucide-react'
import type { BlueprintData } from '@/store/blueprintStore'
import { useState } from 'react'
import { motion } from 'framer-motion'

interface ExportTabProps {
  blueprint: BlueprintData
}

export function ExportTab({ blueprint }: ExportTabProps) {
  const [downloadedJson, setDownloadedJson] = useState(false)
  const [downloadedMd, setDownloadedMd] = useState(false)

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(blueprint, null, 2))
    const downloadAnchorNode = document.createElement('a')
    downloadAnchorNode.setAttribute("href",     dataStr)
    downloadAnchorNode.setAttribute("download", `${blueprint.projectOverview?.projectName || 'blueprint'}.json`)
    document.body.appendChild(downloadAnchorNode)
    downloadAnchorNode.click()
    downloadAnchorNode.remove()
    
    setDownloadedJson(true)
    setTimeout(() => setDownloadedJson(false), 2000)
  }

  const handleExportMarkdown = () => {
    const md = `
# ${blueprint.projectOverview?.projectName || 'Project Blueprint'}

**Description:** ${blueprint.projectOverview?.description}
**Complexity:** ${blueprint.projectOverview?.complexity}
**Est. Timeline:** ${blueprint.projectOverview?.estimatedTimeline}

## Tech Stack
- **Frontend:** ${blueprint?.techStack?.frontend?.join(', ')}
- **Backend:** ${blueprint?.techStack?.backend?.join(', ')}
- **Database:** ${blueprint?.techStack?.database?.join(', ')}
- **Deployment:** ${blueprint?.techStack?.deployment?.join(', ')}

## Features
${blueprint.features?.map(f => `- ${f}`).join('\n')}

## Roadmap
${blueprint.roadmap?.map((r, i) => `### Phase ${i+1}: ${r.phase}\n${r.tasks.map(t => `- [ ] ${t}`).join('\n')}`).join('\n\n')}

## API Architecture
${blueprint.apiRoutes?.map(api => `- **${api.method}** \`${api.path}\`: ${api.description}`).join('\n')}

## Database Schema
\`\`\`sql
${blueprint.databaseSchema}
\`\`\`

## AI Prompt Pipeline
${blueprint.promptPipeline?.map(p => `### Step ${p.step}: ${p.title}\n${p.description}\n\`\`\`text\n${p.prompt}\n\`\`\``).join('\n\n')}
`
    const dataStr = "data:text/markdown;charset=utf-8," + encodeURIComponent(md.trim())
    const downloadAnchorNode = document.createElement('a')
    downloadAnchorNode.setAttribute("href",     dataStr)
    downloadAnchorNode.setAttribute("download", `${blueprint.projectOverview?.projectName || 'blueprint'}.md`)
    document.body.appendChild(downloadAnchorNode)
    downloadAnchorNode.click()
    downloadAnchorNode.remove()

    setDownloadedMd(true)
    setTimeout(() => setDownloadedMd(false), 2000)
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 text-blue-500 mb-4">
          <Download className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Export Blueprint</h2>
        <p className="text-slate-500 mt-2 max-w-lg mx-auto">
          Download your generated architecture, roadmap, and prompt pipelines to use in your local environment or AI editor.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div 
          whileHover={{ y: -2 }}
          className="border border-slate-200 bg-white rounded-2xl p-6 shadow-sm flex flex-col items-center text-center group hover:border-primary/30 transition-colors"
        >
          <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <FileText className="w-6 h-6 text-slate-600" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">Markdown Export</h3>
          <p className="text-sm text-slate-500 mb-6 flex-1">
            Perfect for feeding into AI code editors like Cursor or Windsurf. Contains all architecture details and prompts.
          </p>
          <Button 
            className="w-full" 
            onClick={handleExportMarkdown}
            variant={downloadedMd ? "secondary" : "default"}
          >
            {downloadedMd ? <CheckCircle2 className="w-4 h-4 mr-2" /> : <Download className="w-4 h-4 mr-2" />}
            {downloadedMd ? "Downloaded" : "Download .md"}
          </Button>
        </motion.div>

        <motion.div 
          whileHover={{ y: -2 }}
          className="border border-slate-200 bg-white rounded-2xl p-6 shadow-sm flex flex-col items-center text-center group hover:border-blue-500/30 transition-colors"
        >
          <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <FileJson className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">JSON Export</h3>
          <p className="text-sm text-slate-500 mb-6 flex-1">
            Raw structured data. Perfect for importing into other tools, custom scripts, or backing up the state.
          </p>
          <Button 
            className="w-full bg-blue-600 hover:bg-blue-700" 
            onClick={handleExportJson}
            variant={downloadedJson ? "secondary" : "default"}
          >
            {downloadedJson ? <CheckCircle2 className="w-4 h-4 mr-2" /> : <Download className="w-4 h-4 mr-2" />}
            {downloadedJson ? "Downloaded" : "Download .json"}
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
