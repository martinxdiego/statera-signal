import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

// Helper type for the form
export type ContactFormValues = z.infer<typeof api.contact.create.input>;

export function useContactMutation() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: ContactFormValues) => {
      const res = await fetch(api.contact.create.path, {
        method: api.contact.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        // Try to parse error message from backend
        try {
          const errorData = await res.json();
          // Check if it matches our validation error schema
          const validationError = api.contact.create.responses[400].safeParse(errorData);
          if (validationError.success) {
            throw new Error(validationError.data.message);
          }
          // Fallback generic error
          throw new Error("Failed to submit contact request");
        } catch (e) {
          if (e instanceof Error) throw e;
          throw new Error("An unexpected error occurred");
        }
      }

      return api.contact.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Request Sent",
        description: "We have received your inquiry and will be in touch shortly.",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Submission Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
