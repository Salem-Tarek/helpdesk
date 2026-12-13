"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { cn } from "cn"
import { ChevronDownIcon, CheckIcon, ChevronUpIcon, XIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"

type SelectItems = SelectPrimitive.Root.Props<any, any>["items"]

type SelectContextValue = {
  isMultiple: boolean
  items?: SelectItems
  itemToStringLabel?: (itemValue: any) => string
  onRemoveValue?: (itemValue: any) => void
}

const SelectContext = React.createContext<SelectContextValue>({
  isMultiple: false,
})

function resolveOptionLabel(
  value: unknown,
  items?: SelectItems,
  itemToStringLabel?: (itemValue: any) => string
): React.ReactNode {
  if (itemToStringLabel) {
    return itemToStringLabel(value)
  }

  if (items) {
    if (Array.isArray(items)) {
      for (const entry of items) {
        if (entry && typeof entry === "object" && "items" in entry && Array.isArray(entry.items)) {
          const match = entry.items.find((item: any) => Object.is(item.value, value))
          if (match) return match.label
        } else if (entry && typeof entry === "object" && "value" in entry && Object.is(entry.value, value)) {
          return entry.label
        }
      }
    } else if (typeof items === "object") {
      const record = items as Record<string, React.ReactNode>
      const key = String(value)
      if (key in record) {
        return record[key]
      }
    }
  }

  if (value && typeof value === "object" && "label" in value) {
    return (value as { label: React.ReactNode }).label
  }

  if (items !== undefined) {
    return null
  }

  return String(value)
}

function Select<Value, Multiple extends boolean | undefined = false>({
  isMultiple: isMultipleProp,
  multiple,
  items,
  itemToStringLabel,
  isItemEqualToValue,
  value,
  defaultValue,
  onValueChange,
  ...props
}: SelectPrimitive.Root.Props<Value, Multiple> & {
  isMultiple?: Multiple
}) {
  const isMultiple = Boolean(isMultipleProp ?? multiple)
  const isControlled = value !== undefined
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const currentValue = isControlled ? value : internalValue

  const handleValueChange: SelectPrimitive.Root.Props<Value, Multiple>["onValueChange"] = (
    nextValue,
    eventDetails
  ) => {
    if (!isControlled) {
      setInternalValue(nextValue)
    }
    onValueChange?.(nextValue, eventDetails)
  }

  const handleRemoveValue = React.useCallback(
    (itemToRemove: Value) => {
      if (!isMultiple || !Array.isArray(currentValue)) return
      const nextValue = currentValue.filter((item) =>
        isItemEqualToValue
          ? !isItemEqualToValue(item, itemToRemove)
          : !Object.is(item, itemToRemove)
      ) as Value[]

      if (!isControlled) {
        setInternalValue(nextValue as typeof defaultValue)
      }
      onValueChange?.(
        nextValue as Parameters<NonNullable<typeof onValueChange>>[0],
        { reason: "none" } as SelectPrimitive.Root.ChangeEventDetails
      )
    },
    [currentValue, isControlled, isItemEqualToValue, isMultiple, onValueChange]
  )

  const contextValue = React.useMemo<SelectContextValue>(
    () => ({
      isMultiple,
      items,
      itemToStringLabel,
      onRemoveValue: isMultiple ? handleRemoveValue : undefined,
    }),
    [handleRemoveValue, isMultiple, itemToStringLabel, items]
  )

  return (
    <SelectContext.Provider value={contextValue}>
      <SelectPrimitive.Root
        multiple={(isMultipleProp ?? multiple) as Multiple}
        items={items}
        itemToStringLabel={itemToStringLabel}
        isItemEqualToValue={isItemEqualToValue}
        value={value}
        defaultValue={defaultValue}
        onValueChange={handleValueChange}
        {...props}
      />
    </SelectContext.Provider>
  )
}

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1 p-1", className)}
      {...props}
    />
  )
}

function SelectValue({
  className,
  children,
  placeholder,
  ...props
}: SelectPrimitive.Value.Props) {
  const { isMultiple, items, itemToStringLabel, onRemoveValue } =
    React.useContext(SelectContext)

  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      placeholder={placeholder}
      className={cn(
        "flex flex-1 text-left",
        isMultiple && "flex-wrap items-center gap-1",
        className
      )}
      {...props}
    >
      {children ??
        (isMultiple
          ? (selectedValues: unknown) => {
            if (!Array.isArray(selectedValues) || selectedValues.length === 0) {
              return placeholder ?? null
            }

            const resolvedItems = selectedValues
              .map((item) => ({
                item,
                label: resolveOptionLabel(item, items, itemToStringLabel),
              }))
              .filter(
                (entry): entry is { item: unknown; label: React.ReactNode } =>
                  entry.label !== null && entry.label !== undefined
              )

            if (resolvedItems.length === 0) {
              return placeholder ?? null
            }

            return resolvedItems.map(({ item, label }, index) => (
                <Badge
                  key={`${String(item)}-${index}`}
                  variant="secondary"
                  className="gap-1 pr-1"
                >
                  <span>{label}</span>
                  {onRemoveValue && (
                    <span
                      role="button"
                      tabIndex={0}
                      aria-label={`Remove ${String(label)}`}
                      onPointerDown={(event) => {
                        event.preventDefault()
                        event.stopPropagation()
                      }}
                      onClick={(event) => {
                        event.preventDefault()
                        event.stopPropagation()
                        onRemoveValue(item)
                      }}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault()
                          event.stopPropagation()
                          onRemoveValue(item)
                        }
                      }}
                      className="cursor-pointer rounded-full p-0.5 hover:bg-foreground/10"
                    >
                      <XIcon className="size-3" />
                    </span>
                  )}
                </Badge>
              ))
          }
          : undefined)}
    </SelectPrimitive.Value>
  )
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: SelectPrimitive.Trigger.Props & {
  size?: "sm" | "default"
}) {
  const { isMultiple } = React.useContext(SelectContext)

  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      data-multiple={isMultiple || undefined}
      className={cn(
        "flex w-fit items-center justify-between gap-1.5 rounded-sm border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] data-[multiple=true]:h-auto data-[multiple=true]:whitespace-normal data-[multiple=true]:data-[size=default]:min-h-8 data-[multiple=true]:data-[size=default]:py-1 data-[multiple=true]:data-[size=sm]:min-h-7 data-[multiple=true]:data-[size=sm]:py-0.5 not-data-[multiple=true]:*:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon className="pointer-events-none size-4 text-muted-foreground" />
        }
      />
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  alignItemWithTrigger = true,
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
  >) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-align-trigger={alignItemWithTrigger}
          className={cn("relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-sm bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className)}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  ...props
}: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn("px-1.5 py-1 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center" />
        }
      >
        <CheckIcon className="pointer-events-none" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronUpIcon
      />
    </SelectPrimitive.ScrollUpArrow>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn(
        "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronDownIcon
      />
    </SelectPrimitive.ScrollDownArrow>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
