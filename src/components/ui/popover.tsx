import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"

const Popover = PopoverPrimitive.Root

const PopoverTrigger = PopoverPrimitive.Trigger

const PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(({ className, align = "center", sideOffset = 4, ...props }, ref) => {
  React.useEffect(() => {
    // Force popover to get theme colors from root element
    const checkPopover = () => {
      const popoverElements = document.querySelectorAll('[role="dialog"]')
      popoverElements.forEach((el) => {
        if (el.getAttribute('data-radix-popover-content') !== null) {
          const root = document.documentElement
          const isDark = root.classList.contains('dark')
          const isOcean = root.classList.contains('ocean')
          const isSilver = root.classList.contains('silver')
          
          let bgColor = '#ffffff'
          let textColor = '#0f0f0f'
          let borderColor = '#e5e5e5'
          
          if (isDark) {
            bgColor = '#1a1a1e'
            textColor = '#e5e5e7'
            borderColor = '#2d2d35'
          } else if (isOcean) {
            bgColor = '#0f1419'
            textColor = '#e0f4ff'
            borderColor = '#1a3a47'
          } else if (isSilver) {
            bgColor = '#14191f'
            textColor = '#eef0f5'
            borderColor = '#24313f'
          }
          
          el.style.backgroundColor = bgColor
          el.style.color = textColor
          el.style.borderColor = borderColor
          el.style.borderWidth = '1px'
        }
      })
    }
    
    checkPopover()
    const timer = setInterval(checkPopover, 100)
    
    return () => clearInterval(timer)
  }, [])

  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        ref={ref}
        align={align}
        sideOffset={sideOffset}
        className={`z-50 w-72 rounded-md shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 p-4 ${className}`}
        {...props}
      />
    </PopoverPrimitive.Portal>
  )
})
PopoverContent.displayName = PopoverPrimitive.Content.displayName

export { Popover, PopoverTrigger, PopoverContent }
