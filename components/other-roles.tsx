import otherRoles from "@/content/other-roles.json"

type OtherRole = {
  id: string
  position: string
  company: string
  location?: string
  period: string
  description: string
}

const roles: OtherRole[] = otherRoles

/**
 * Jobs and internships outside IT. Kept in content/other-roles.json rather than the database,
 * so they sit below the IT career and never mix with it.
 */
export function OtherRoles() {
  return (
    <ul className="grid max-w-3xl gap-x-10 gap-y-6 sm:grid-cols-2">
      {roles.map((role) => (
        <li key={role.id} className="border-t pt-4">
          <p className="micro text-muted-foreground">{role.period}</p>
          <h4 className="mt-2 font-semibold leading-snug">{role.position}</h4>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {role.company}
            {role.location ? `, ${role.location}` : null}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{role.description}</p>
        </li>
      ))}
    </ul>
  )
}
