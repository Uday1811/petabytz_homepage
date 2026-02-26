import { useMutation } from "@tanstack/react-query";
import { api, type SubscribeInput } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useNewsletter() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: SubscribeInput) => {
      const res = await fetch(api.newsletter.subscribe.path, {
        method: api.newsletter.subscribe.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to subscribe");
      }

      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Successfully Subscribed!",
        description: "Thank you for joining our newsletter.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Subscription Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
