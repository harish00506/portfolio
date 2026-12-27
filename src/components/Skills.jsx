/*
 * Why: A recruiter looks for one tool name; forty-three tinted chips made every name compete.
 * What: The /about skills table (default export) and the plain-text list it is made of (SkillList),
 *       which the home page snapshot also uses.
 * Result: One row per group, names in reading-size text, nothing that looks like a button.
 * Changelog: 2026-12-27 - Chips became SkillList, rows moved closer, header comment added.
 */
import Section from './Section.jsx'
import { skills } from '../data/portfolio.js'

/**
 * Skill names as one comma-separated line that wraps between names, never inside one unless a single
 * name is wider than the column (large text on a small phone).
 *
 * Input:  items - array of skill names. className - text size for the place it is used.
 * Output: a <ul>, so a screen reader still announces how many there are.
 */
export function SkillList({ items, className = '' }) {
  return (
    // Tailwind's reset drops the bullets, and Safari then drops the list role; role="list" restores it.
    <ul role="list" className={`text-pretty leading-relaxed text-foreground ${className}`}>
      {items.flatMap((item, i) => [
        // The space sits between the items: inside an inline-block it would collapse.
        i > 0 && ' ',
        <li key={item} className="inline-block">
          {item}
          {i < items.length - 1 && ','}
        </li>,
      ])}
    </ul>
  )
}

/** The skills section: each group's name on the left, its tools on the right. No input. */
export default function Skills() {
  return (
    <Section id="skills" title="Tools & technologies">
      <div className="space-y-7 sm:space-y-6">
        {skills.map((group) => (
          <div key={group.group} className="reveal grid gap-1 sm:grid-cols-[180px_1fr] sm:items-baseline sm:gap-8">
            <h3 className="display text-lg font-semibold text-foreground">{group.group}</h3>
            <SkillList items={group.items} className="max-w-[65ch] text-lg" />
          </div>
        ))}
      </div>
    </Section>
  )
}
