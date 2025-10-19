// src/components/ui/AccordionMenu.jsx
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

// This file creates styled versions of the Radix components,
// allowing us to have a reusable, professional accordion menu.

export const AccordionMenu = forwardRef(({...props}, ref) => (
    <AccordionPrimitive.Root ref={ref} {...props} />
));

export const AccordionMenuItem = forwardRef(({ className, ...props }, ref) => (
    <AccordionPrimitive.Item ref={ref} className={cn('border-b-0', className)} {...props} />
));

export const AccordionMenuTrigger = forwardRef(({ className, children, ...props }, ref) => (
    <AccordionPrimitive.Header className="flex">
        <AccordionPrimitive.Trigger
            ref={ref}
            className={cn('flex flex-1 items-center justify-between py-2 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180', className)}
            {...props}
        >
            {children}
            {/* You can add a Chevron icon here if you like */}
        </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
));

export const AccordionMenuContent = forwardRef(({ className, children, ...props }, ref) => (
    <AccordionPrimitive.Content
        ref={ref}
        className="overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
        {...props}
    >
        <div className={cn('pb-4 pt-0', className)}>{children}</div>
    </AccordionPrimitive.Content>
));