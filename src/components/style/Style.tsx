interface StyleProps {
  /** Raw CSS to inject into the document. */
  children?: string | false | null;
}

/**
 * Injects a block of global CSS for as long as the component is mounted.
 *
 * Local replacement for the `style-it` dependency. The project only needed
 * global CSS injection, so this keeps that behavior with a typed function
 * component and native React rendering instead of porting style-it's legacy
 * class-based scoping API.
 */
export function Style({ children }: StyleProps) {
  if (typeof children !== "string" || !children.trim()) {
    return null;
  }

  return <style data-cp-style>{children}</style>;
}
