/*!
 * From Uiverse.io by tirth_5172 - https://uiverse.io/tirth_5172/yellow-pug-84
 * MIT License, Copyright (c) tirth_5172 (Tirth Keraliya)
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
import { Slot, Slottable } from "@radix-ui/react-slot";
import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

const sizes = {
  default: "px-8 py-4 text-base",
  sm: "min-h-10 px-4 py-2 text-sm",
  icon: "size-9 shrink-0",
};

type AnimatedButtonProps = ComponentPropsWithoutRef<"button"> & {
  asChild?: boolean;
  size?: keyof typeof sizes;
};

const AnimatedButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ asChild = false, size = "default", type, className, children, ...props }, ref) => {
    const Component = asChild ? Slot : "button";

    return (
      <Component
        ref={ref}
        type={asChild ? type : type ?? "button"}
        className={cn(
          "group/animated-button relative isolate inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg bg-portfolio-dark-blue text-center font-['Barlow',Arial,sans-serif] uppercase text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-portfolio-dark-blue disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:outline-white [&_svg]:shrink-0",
          sizes[size],
          className,
        )}
        {...props}
      >
        <Slottable>{children}</Slottable>
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <span className="absolute left-[-75%] top-0 z-10 h-full w-1/2 rotate-12 bg-white/20 blur-lg transition-[left] duration-1000 ease-in-out group-[:hover:not(:disabled)]/animated-button:left-[125%] motion-reduce:hidden" />
          <span className="absolute left-0 top-0 h-[20%] w-1/2 rounded-tl-lg border-l-2 border-t-2 border-portfolio-light-blue" />
          <span className="absolute right-0 top-0 h-[60%] w-1/2 rounded-tr-lg border-r-2 border-t-2 border-portfolio-light-blue transition-[height] duration-300 group-[:hover:not(:disabled)]/animated-button:h-[90%] motion-reduce:transition-none" />
          <span className="absolute bottom-0 left-0 h-[60%] w-1/2 rounded-bl-lg border-b-2 border-l-2 border-portfolio-light-blue transition-[height] duration-300 group-[:hover:not(:disabled)]/animated-button:h-[90%] motion-reduce:transition-none" />
          <span className="absolute bottom-0 right-0 h-[20%] w-1/2 rounded-br-lg border-b-2 border-r-2 border-portfolio-light-blue" />
        </span>
      </Component>
    );
  },
);
AnimatedButton.displayName = "AnimatedButton";

export default AnimatedButton;
