import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ExternalLink, Terminal, Zap, Shield, Layout, Ghost, Download } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 py-16 max-w-4xl">
        {/* Hero Section */}
        <div className="text-center space-y-8 mb-20">
          <Badge variant="destructive" className="text-sm md:text-base px-4 py-2 border-2 animate-pulse">
            <span className="mr-2">⚠</span> A Public Service Announcement
          </Badge>

          <div className="relative">
            <h1 className="text-4xl md:text-7xl font-black tracking-tight uppercase glitch-effect text-glow mb-4">
              Just Use Motherfuckin&apos; <br />
              <span className="text-primary block mt-2">&lt;shadcn/ui&gt;</span>
            </h1>
            <div className="absolute -inset-1 bg-primary/20 blur-2xl -z-10 opacity-50" />
          </div>

          <p className="text-lg md:text-2xl text-muted-foreground max-w-2xl mx-auto font-mono border-l-4 border-primary pl-6 text-left">
            {">"} Stop fucking around with bloated UI kits, proprietary design systems,
            and vendor lock-in bullshit. <br />
            {">"} Your team deserves better.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
             <Button size="lg" className="text-lg h-14 w-full sm:w-auto">
                INITIALIZE_PROJECT
             </Button>
             <Button size="lg" variant="outline" className="text-lg h-14 w-full sm:w-auto">
                READ_DOCS.EXE
             </Button>
          </div>
        </div>

        <Separator className="my-12 opacity-50" />

        {/* Main Rant Section */}
        <div className="space-y-12 mb-20">
          <Card className="border-destructive/50">
            <CardHeader>
              <CardTitle className="text-2xl md:text-3xl text-destructive flex items-center gap-3">
                <span className="text-4xl">☠</span> The Problem With Your Shit
              </CardTitle>
              <CardDescription className="text-base font-mono">
                 [ERROR] UI stack overflow detected.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 text-lg font-mono">
              <p>
                <span className="text-destructive font-bold">{">"}</span> You&apos;re using some proprietary component library that weighs 500KB minified.
                You can&apos;t customize jack shit without writing hacky CSS overrides that break 
                every time they push an update. Your bundle size is through the roof, your users 
                are rage-quitting on slow connections, and you&apos;re locked into their ecosystem 
                like a chump.
              </p>
              <p>
                <span className="text-destructive font-bold">{">"}</span> Or maybe you built your own &quot;design system&quot; from scratch. Cool story bro.
                How&apos;s that going? Oh wait, you&apos;re three sprints behind because you&apos;re 
                maintaining a fucking UI library instead of shipping features. Your team is arguing 
                about button variants in Figma while your competitors are eating your lunch.
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/50">
            <CardHeader>
              <CardTitle className="text-2xl md:text-3xl text-primary flex items-center gap-3">
                <Terminal className="w-8 h-8" /> The shadcn/ui Way
              </CardTitle>
              <CardDescription className="text-base font-mono">
                [SUCCESS] Ownership restored.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 text-lg font-mono">
              <p>
                Here&apos;s the deal: shadcn/ui doesn&apos;t install as a package. It copies 
                components directly into your codebase. That means <strong>you own the code</strong>. 
                You want to change something? Change it. No wrapper components. No style overrides. 
                No bullshit.
              </p>
              <p>
                It&apos;s built on <strong>Radix UI primitives</strong> for accessibility and behavior, 
                styled with <strong>Tailwind CSS</strong> for that sweet utility-first workflow. 
                You get unstyled, accessible components that you can customize however the fuck 
                you want. Zero runtime overhead. Zero vendor lock-in. Zero regrets.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Benefits Section */}
        <div className="mb-20">
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="h-[2px] w-12 bg-primary"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-center uppercase tracking-widest text-glow">
              Why This Shit Works
            </h2>
            <div className="h-[2px] w-12 bg-primary"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-6 h-6 text-accent" />
                  <span className="text-accent">No Lock-in</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  The components live in your repo. Update them whenever you want. 
                  Fork them. Delete them. Nobody gives a shit because it&apos;s your code. 
                  No more waiting for maintainers to merge your PR or cut a release.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Ghost className="w-6 h-6 text-secondary" />
                  <span className="text-secondary">Full Ownership</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Every line of code is in your codebase. Debug it. Modify it. Understand it. 
                  No more digging through node_modules trying to figure out why Button.tsx 
                  is doing weird shit in production.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-6 h-6 text-yellow-400" />
                  <span className="text-yellow-400">Tailwind First</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Built with Tailwind CSS. Use the same utility classes you already know. 
                  No learning curve. No custom theming syntax. No CSS-in-JS runtime. 
                  Just Tailwind. Like it fucking should be.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Layout className="w-6 h-6 text-purple-400" />
                  <span className="text-purple-400">Composable AF</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Each component is a building block. Combine them however you want. 
                  No fighting with prop APIs. No praying the library supports your use case. 
                  Just compose shit together like a sane person.
                </p>
              </CardContent>
            </Card>

            <Card className="md:col-span-2 border-primary">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="w-6 h-6 text-primary" />
                  <span className="text-primary">Copy, Paste, Ship</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Installation is literally copying files. That&apos;s it. No package to install. 
                  No peer dependencies. No version conflicts. Copy the components you need, 
                  ship your feature, go home.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <Separator className="my-12 opacity-50" />

        {/* FAQ Section */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center uppercase text-glow">
            Frequently Asked Stupid Questions
          </h2>
          
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-sm md:text-base font-bold">
                But what about updates and bug fixes?
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg space-y-4 font-mono">
                <p>
                  You update them yourself, genius. The components are in your repo. 
                  shadcn/ui releases new versions? Cool. Check the changelog. Copy what you need. 
                  Done. You&apos;re not at the mercy of package managers or breaking changes.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="text-sm md:text-base font-bold">
                Isn&apos;t copying code bad practice?
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg space-y-4 font-mono">
                <p>
                  No, you fucking donkey. Copying third-party code into your project is literally 
                  how software has worked since the beginning of time. You know what&apos;s bad 
                  practice? Installing 50 packages with transitive dependencies you don&apos;t 
                  understand and can&apos;t control.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="text-sm md:text-base font-bold">
                What if I need a component that doesn&apos;t exist?
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg space-y-4 font-mono">
                <p>
                  Build it yourself using the same patterns. You have the full source code for 
                  every component. Use them as examples. Follow the same structure. Use Radix UI 
                  primitives if you need complex behavior. Style with Tailwind.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger className="text-sm md:text-base font-bold">
                Our design team won&apos;t let us use pre-built components
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg space-y-4 font-mono">
                <p>
                  Then fucking customize them! That&apos;s the entire point! The components are 
                  starting points, not sacred artifacts. Change the colors. Adjust the spacing. 
                  Modify the variants. Make them match your brand.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger className="text-sm md:text-base font-bold">
                We&apos;re already using [other library], why switch?
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg space-y-4 font-mono">
                <p>
                  If it&apos;s working, don&apos;t switch. This isn&apos;t about rewriting everything 
                  for the sake of it. But next time you start a new project or need to build new 
                  components, consider shadcn/ui.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        <Separator className="my-12 opacity-50" />

        {/* CTA Section */}
        <Card className="bg-transparent border-primary border-4 shadow-[10px_10px_0px_0px_hsl(var(--primary))] mb-20">
          <CardHeader>
            <CardTitle className="text-4xl text-center text-primary text-glow">
              Stop Making Excuses
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-8 text-center">
            <p className="text-xl font-mono">
              Your users don&apos;t care about your component library drama. They want 
              fast, accessible, functional interfaces. shadcn/ui gives you the tools to 
              build them without the bullshit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button 
                size="lg" 
                variant="default"
                asChild
                className="text-lg h-14"
              >
                <a 
                  href="https://ui.shadcn.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  CHECK_IT_OUT <ExternalLink className="w-5 h-5" />
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="secondary"
                asChild
                className="text-lg h-14"
              >
                <a 
                  href="https://ui.shadcn.com/docs" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  READ_THE_DOCS <ExternalLink className="w-5 h-5" />
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-16 text-muted-foreground font-mono text-xs">
          <p>
            This entire page was built with shadcn/ui components. No bullshit libraries. 
            No vendor lock-in. Just components living in the codebase.
          </p>
          <p className="mt-2 text-destructive">
             Made with rage and Tailwind CSS.
          </p>
        </div>
      </main>
    </div>
  );
}
