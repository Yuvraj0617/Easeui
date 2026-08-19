import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Button, Tooltip } from "@/components";

function TooltipPage() {
  const usageCode = `import { Button, Tooltip } from "@/components";

<Tooltip content="Create a new project" side="top">
  <Button hoverAnimation="none">Create a Project </Button>
</Tooltip>`;

  const positionsCode = `<div className="flex gap-4">
  <Tooltip content="Appears above" side="top">
    <Button hoverAnimation="none" variant="outline">Top</Button>
  </Tooltip>
  <Tooltip content="Appears below" side="bottom">
    <Button hoverAnimation="none" variant="outline">Bottom</Button>
  </Tooltip>
</div>`;

  const propsData = [
    
    {
      prop: "side",
      type: `"top" | "right" | "bottom" | "left"`,
      default: `"top"`,
      description: "Controls where the tooltip appears around the trigger.",
    },
    {
      prop: "variant",
      type: `"dark" | "light" | "primary"`,
      default: `"dark"`,
      description: "The visual style of the tooltip surface.",
    },
    {
      prop: "delay",
      type: "number",
      default: "0",
      description: "Delay in milliseconds before the tooltip fades in.",
    },
    {
      prop: "disabled",
      type: "boolean",
      default: "false",
      description: "Prevents the tooltip from rendering.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-12" style={{ color: "var(--text-color)" }}>
      <header className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Tooltip</h1>
        <p className="text-gray-600 text-lg">
          Displays contextual information when a user hovers or focuses an
          element.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={usageCode}>
          <Tooltip content="Create a new project" side="top">
            <Button hoverAnimation="none">Create a project</Button>
          </Tooltip>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Positions</h2>
        <ComponentDemo code={positionsCode}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Tooltip content="Appears above" side="top" variant="dark">
              <Button hoverAnimation="none" variant="outline">
                Top
              </Button>
            </Tooltip>
            <Tooltip content="Appears on the right" side="right" variant="light">
              <Button hoverAnimation="none" variant="outline">
                Right
              </Button>
            </Tooltip>
            <Tooltip content="Appears below" side="bottom" variant="primary">
              <Button hoverAnimation="none" variant="outline">
                Bottom
              </Button>
            </Tooltip>
            <Tooltip content="Appears on the left" side="left" delay={100}>
              <Button hoverAnimation="none" variant="outline">
                Left
              </Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
}

export default TooltipPage;
