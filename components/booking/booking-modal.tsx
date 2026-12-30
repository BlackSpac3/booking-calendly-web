"use client"

import { Dialog } from "@base-ui/react/dialog"
import { Drawer } from "@base-ui/react/drawer"
import { useState } from "react"

import { BookingPanel } from "@/components/booking/booking-panel"
import { useMediaQuery } from "@/hooks/use-media-query"
import type { BookingRequest } from "@/lib/booking-request"

type ModalProps = {
  isOpen: boolean
  request: BookingRequest
  /** Gets focus back on close. */
  opener?: HTMLElement
  onClose: () => void
  /** After the closing animation, so what's on screen doesn't change during it. */
  onClosed?: () => void
}

/** A dialog on wide screens, a drawer from the bottom on phones. */
export function BookingModal(props: ModalProps) {
  const isWide = useMediaQuery("(min-width: 48rem)")
  // An old /book link opens this as the page loads, before the width is known.
  if (isWide === null) return null
  return <SizedModal isWide={isWide} {...props} />
}

/** Keeps its shape while open, so turning a phone doesn't lose what was typed. */
function SizedModal({ isWide, ...props }: ModalProps & { isWide: boolean }) {
  const [held, setHeld] = useState({ isOpen: false, isWide })
  if (held.isOpen !== props.isOpen) setHeld({ isOpen: props.isOpen, isWide })
  const useDialog = props.isOpen && held.isOpen ? held.isWide : isWide
  return useDialog ? <BookingDialog {...props} /> : <BookingDrawer {...props} />
}

function BookingDialog(props: ModalProps) {
  const { isOpen, request, opener, onClose, onClosed } = props
  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => !open && onClose()}
      onOpenChangeComplete={(open) => !open && onClosed?.()}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup
          initialFocus={false}
          finalFocus={() => (opener?.isConnected ? opener : true)}
          className="fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-3rem)] w-[calc(100%-3rem)] max-w-2xl -translate-1/2 flex-col overflow-hidden rounded-3xl border bg-popover text-popover-foreground shadow-2xl shadow-black/30 transition-[opacity,scale] duration-250 ease-enter outline-none data-ending-style:scale-97 data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:scale-97 data-starting-style:opacity-0 motion-reduce:data-ending-style:scale-100 motion-reduce:data-starting-style:scale-100"
        >
          <div className="relative min-h-0 [scrollbar-width:thin] [scrollbar-color:var(--input)_transparent] overflow-y-auto overscroll-contain">
            <BookingPanel request={request} parts={Dialog} onClose={onClose} />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function BookingDrawer(props: ModalProps) {
  const { isOpen, request, opener, onClose, onClosed } = props
  return (
    <Drawer.Root
      open={isOpen}
      onOpenChange={(open) => !open && onClose()}
      onOpenChangeComplete={(open) => !open && onClosed?.()}
    >
      <Drawer.VirtualKeyboardProvider>
        <Drawer.Portal>
          <Drawer.Backdrop className="fixed inset-0 z-50 bg-black opacity-[calc(0.6*(1-var(--drawer-swipe-progress)))] transition-opacity duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:duration-0" />
          <Drawer.Viewport className="fixed inset-0 z-50 flex items-end justify-center">
            {/* The 3rem below the screen edge covers the gap when pulled up. */}
            <Drawer.Popup
              initialFocus={false}
              finalFocus={() => (opener?.isConnected ? opener : true)}
              className="-mb-12 flex max-h-[calc(92dvh+3rem)] w-full [transform:translateY(var(--drawer-swipe-movement-y))] flex-col rounded-t-3xl border-t bg-popover pb-12 text-popover-foreground transition-transform duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] outline-none data-ending-style:[transform:translateY(100%)] data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-starting-style:[transform:translateY(100%)] data-swiping:select-none motion-reduce:transition-none"
            >
              <div
                aria-hidden
                className="mx-auto mt-3 h-1 w-10 shrink-0 rounded-full bg-input"
              />
              <Drawer.Content className="min-h-0 flex-1 touch-auto [scrollbar-width:thin] [scrollbar-color:var(--input)_transparent] overflow-y-auto overscroll-contain">
                <BookingPanel
                  request={request}
                  parts={Drawer}
                  onClose={onClose}
                />
              </Drawer.Content>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.VirtualKeyboardProvider>
    </Drawer.Root>
  )
}
