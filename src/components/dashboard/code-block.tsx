'use client'
import { Button } from "../ui/button";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function CodeBlock({ code }: { code: string }) {
    const [hasCopied, setHasCopied] = useState(false);
    const { toast } = useToast();

    const copyToClipboard = () => {
        navigator.clipboard.writeText(code);
        setHasCopied(true);
        toast({ title: 'Copied to clipboard!' });
        setTimeout(() => setHasCopied(false), 2000);
    };

    return (
        <div className="relative rounded-lg bg-muted p-4 font-mono text-sm">
             <pre className="overflow-x-auto whitespace-pre-wrap break-all">
                <code>{code}</code>
            </pre>
            <Button size="icon" variant="ghost" className="absolute top-2 right-2 h-8 w-8" onClick={copyToClipboard}>
                {hasCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                <span className="sr-only">Copy code</span>
            </Button>
        </div>
    );
}
