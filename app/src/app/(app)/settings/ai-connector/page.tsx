import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'

const SETTINGS_TABS = [
  { label: 'Profile',    href: '/settings' },
  { label: 'API Keys',   href: '/settings/api' },
  { label: 'Connections',href: '/settings/connections' },
  { label: 'AI Tools',   href: '/settings/ai-connector' },
  { label: 'Usage',      href: '/settings/usage' },
]

const AI_TOOLS = [
  { id: 'anthropic', name: 'Anthropic Claude', hint: 'Script generation, topic research', placeholder: 'sk-ant-…', connected: false },
  { id: 'openai',    name: 'OpenAI',           hint: 'Whisper captions, Dall-E fallback',  placeholder: 'sk-…',     connected: false },
  { id: 'elevenlabs',name: 'ElevenLabs',       hint: 'Voiceover synthesis',                placeholder: 'el_…',     connected: false },
  { id: 'fal',       name: 'fal.ai',           hint: 'Flux image generation',              placeholder: 'fal_…',    connected: false },
  { id: 'creatomate',name: 'Creatomate',        hint: 'Video assembly and rendering',       placeholder: 'cr_…',     connected: false },
  { id: 'serpapi',   name: 'SerpAPI',           hint: 'Google Trends data',                placeholder: 'serp_…',   connected: false },
]

export default function AIConnectorPage() {
  return (
    <>
      <Header title="Settings" />
      <div className="pt-[52px]">
        <div className="px-6 py-6 max-w-3xl">
          <div className="flex gap-1 border-b border-[var(--color-border)] mb-8">
            {SETTINGS_TABS.map(tab => (
              <Link key={tab.href} href={tab.href} className={`px-4 pb-3 text-sm font-medium transition-colors ${tab.href === '/settings/ai-connector' ? 'text-[var(--color-text)] border-b-2 border-[var(--color-accent)] -mb-px' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'}`}>
                {tab.label}
              </Link>
            ))}
          </div>

          <p className="text-sm text-[var(--color-text-secondary)] mb-6">
            Connect your own API keys. Keys are stored encrypted and never shared.
          </p>

          <div className="space-y-3">
            {AI_TOOLS.map(tool => (
              <div key={tool.id} className="flex items-center justify-between p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)]">
                <div>
                  <p className="text-sm font-medium text-[var(--color-text)]">{tool.name}</p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{tool.hint}</p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="password"
                    placeholder={tool.placeholder}
                    className="h-8 w-40 rounded-[var(--radius-sm)] border border-[var(--color-border-input)] bg-[var(--color-surface-raised)] px-2.5 text-xs text-[var(--color-text)] font-mono placeholder:text-[var(--color-text-muted)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-accent)]"
                  />
                  <Button variant="secondary" size="sm">Save</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
