import {
    Alert,
    AlertDescription,
    AlertTitle,
} from "@/components/ui/alert";
import { type KcContext } from "../KcContext";
import { AlertCircle, CheckCircle2, Info, AlertTriangle } from "lucide-react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useI18n } from "../i18n";

interface KcAlertProps {
    kcContext: KcContext;
    message?: {
        type: "error" | "warning" | "success" | "info";
        summary: string;
    };
    className?: string;
}

const icons = {
    error: AlertCircle,
    warning: AlertTriangle,
    success: CheckCircle2,
    info: Info,
};

export function KcAlert({ kcContext, message, className }: KcAlertProps) {
    const { i18n } = useI18n({ kcContext });

    if (!message) return null;

    const Icon = icons[message.type];

    return (
        <Alert variant={message.type === "error" ? "destructive" : "default"} className={className}>
            <Icon className="h-4 w-4" />
            <AlertTitle>{i18n.msgStr(`alert.${message.type}`)}</AlertTitle>
            <AlertDescription
                className="[overflow-wrap:anywhere]"
                dangerouslySetInnerHTML={{ __html: kcSanitize(message.summary) }}
            />
        </Alert>
    );
}
