import { TerminalWindow } from '../components/TerminalWindow';
import { ScrollReveal } from '../components/ScrollReveal';
import { SkillRow } from '../components/SkillRow';
import { skillGroups } from '../data/skills';

export function Skills() {
  return (
    <div id="skills" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16">
      <ScrollReveal>
        <TerminalWindow title="skills --list">
          <div className="grid gap-8 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <h3 className="text-glow mb-3 font-bold uppercase text-term-secondary">
                  {group.label}
                </h3>
                <div className="space-y-2">
                  {group.skills.map((s, i) => (
                    <ScrollReveal key={s.name} delay={i * 0.06}>
                      <SkillRow name={s.name} value={s.level * 20} icon={s.icon} />
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TerminalWindow>
      </ScrollReveal>
    </div>
  );
}
