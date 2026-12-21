"use client";

import { blockUser } from "@/actions/social";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function BlockDialog({ userId, name, returnTo }: { userId: string; name: string; returnTo: string }) {
  return (
    <Dialog>
      <DialogTrigger className="text-xs text-muted-foreground underline-offset-4 hover:underline">
        Block
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">Block {name}?</DialogTitle>
          <DialogDescription>
            Their notes and replies will disappear from your view. You can undo this on the You tab. They are not told.
          </DialogDescription>
        </DialogHeader>
        <form action={blockUser}>
          <input type="hidden" name="userId" value={userId} />
          <input type="hidden" name="returnTo" value={returnTo} />
          <Button type="submit" className="h-11 rounded-full">
            Block this quiet name
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
