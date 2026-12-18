import { TerminalWindow } from '../components/TerminalWindow';
import { ScrollReveal } from '../components/ScrollReveal';
import { SkillChip } from '../components/SkillChip';
import { skillGroups } from '../data/skills';
import { SectionHeader } from '../components/SectionHeader';

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16">
      <SectionHeader id="skills" command="skills --list" title="skills" hint="The languages and tools I reach for most." />
      <ScrollReveal>
        <TerminalWindow title="skills.json">
          <div className="divide-y divide-term-border">
            {skillGroups.map((group) => (
              <div
                key={group.label}
                className="grid gap-3 py-5 first:pt-0 last:pb-0 sm:grid-cols-[9rem_1fr] sm:gap-6"
              >
                <h3 className="text-glow font-bold uppercase tracking-wider text-term-secondary">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  {group.skills.map((s, i) => (
                    <ScrollReveal key={s.name} from="left" delay={i * 0.05}>
                      <SkillChip name={s.name} icon={s.icon} />
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TerminalWindow>
      </ScrollReveal>
    </section>
  );
}
