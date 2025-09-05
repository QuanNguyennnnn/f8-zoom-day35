import Button from "../../components/Button";

export default function ButtonsDemo() {
  return (
    <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
      {/* Basic Button */}
      <Button>Click me</Button>

      {/* Primary Button */}
      <Button primary>Primary Button</Button>

      {/* Link Button */}
      <Button href="https://google.com" target="_blank">
        Go to Google
      </Button>

      {/* Buttons với kích thước */}
      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
      <Button size="large">Large</Button>

      {/* Buttons với Variants */}
      <Button bordered>Bordered</Button>
      <Button rounded>Rounded</Button>
      <Button primary rounded>
        Primary Rounded
      </Button>

      {/* Disabled Button */}
      <Button disabled>Disabled Button</Button>

      {/* Loading Button */}
      <Button loading primary>
        Loading Button
      </Button>
    </div>
  );
}
