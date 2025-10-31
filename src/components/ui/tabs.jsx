import * as React from "react";
import { cn } from "../../lib/utils";

const Tabs = ({ value, onValueChange, children, ...props }) => {
  const [activeTab, setActiveTab] = React.useState(value);

  React.useEffect(() => {
    if (value) setActiveTab(value);
  }, [value]);

  const handleValueChange = (newValue) => {
    setActiveTab(newValue);
    onValueChange?.(newValue);
  };

  return (
    <div {...props}>
      {React.Children.map(children, (child) =>
        React.cloneElement(child, {
          value: activeTab,
          onValueChange: handleValueChange,
        }),
      )}
    </div>
  );
};

const TabsList = React.forwardRef(
  ({ className, children, value, onValueChange, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
        className,
      )}
      {...props}
    >
      {React.Children.map(children, (child) =>
        React.cloneElement(child, { value, onValueChange }),
      )}
    </div>
  ),
);
TabsList.displayName = "TabsList";

const TabsTrigger = React.forwardRef(
  ({ className, value, onValueChange, children, ...props }, ref) => {
    const triggerValue = props.value || children;
    const isActive = value === triggerValue;

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          isActive ? "bg-background text-foreground shadow-sm" : "",
          className,
        )}
        onClick={() => onValueChange?.(triggerValue)}
        {...props}
      >
        {children}
      </button>
    );
  },
);
TabsTrigger.displayName = "TabsTrigger";

const TabsContent = React.forwardRef(
  ({ className, value, children, ...props }, ref) => {
    const contentValue = props.value;
    const isActive = value === contentValue;

    if (!isActive) return null;

    return (
      <div
        ref={ref}
        className={cn(
          "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);
TabsContent.displayName = "TabsContent";

export { Tabs, TabsList, TabsTrigger, TabsContent };
