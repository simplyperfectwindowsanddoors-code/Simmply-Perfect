import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

const llmsText = `# Simmply Perfect Group

> Simmply Perfect Group provides windows and doors, interior solutions, renovation, metal works, UPVC hardware, and architectural solutions in Hyderabad.

## Website

[Official website](${siteUrl}/)

## Main pages

- [Home](${siteUrl}/)
- [About Simmply Perfect Group](${siteUrl}/about)
- [Windows & Doors](${siteUrl}/windows-doors)
- [Interiors](${siteUrl}/interiors)
- [Renovation](${siteUrl}/renovation)
- [Metal Works](${siteUrl}/metal-works)
- [Hardwares](${siteUrl}/hardwares)
- [Articles](${siteUrl}/articles)
- [Gallery](${siteUrl}/gallery)
- [Contact](${siteUrl}/contact)
- [Careers](${siteUrl}/careers)
- [Affiliate](${siteUrl}/affiliate)
- [Partner](${siteUrl}/partner)

## Topics

- uPVC windows and doors
- Aluminium windows and doors
- Sliding, casement, French, and tilt-and-turn window systems
- Interior solutions
- Home and commercial renovation
- Architectural metal works
- UPVC window and door hardware, tools and accessories
`;

export function GET() {
  return new Response(llmsText, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
