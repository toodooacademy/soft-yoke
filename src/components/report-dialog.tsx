"use client";

import { reportReasons } from "@/config/tags";
import { reportContent } from "@/actions/social";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ReportDialog({ targetType, targetId }: { targetType: "post" | "reply"; targetId: string }) {
  return (
    <Dialog>
      <DialogTrigger className="text-xs text-muted-foreground underline-offset-4 hover:underline">
        Report
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">Tell a caretaker</DialogTitle>
          <DialogDescription>
            This stays with caretakers. The person is not told who asked for a look.
          </DialogDescription>
        </DialogHeader>
        <form action={reportContent} className="grid gap-3">
          <input type="hidden" name="targetType" value={targetType} />
          <input type="hidden" name="targetId" value={targetId} />
          <Label htmlFor={`reason-${targetId}`}>What should they know?</Label>
          <select id={`reason-${targetId}`} name="reason" className="h-11 rounded-xl border border-input bg-card px-3 text-sm" defaultValue={reportReasons[0]}>
            {reportReasons.map((reason) => (
              <option key={reason}>{reason}</option>
            ))}
          </select>
          <Textarea name="note" placeholder="Anything else, if you want (optional)" className="min-h-20" />
          <Button type="submit" className="h-11 rounded-full">
            Send to caretakers
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
