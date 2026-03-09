import { useMutation, useQuery } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useSiteSettings() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["siteSettings"],
    queryFn: async () => {
      if (!actor)
        return { phoneNumber: "0488841883", businessHours: "Mon–Sat 7am–7pm" };
      return actor.getSiteSettings();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useSubmitContactForm() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      email,
      phone,
      message,
      serviceType,
    }: {
      name: string;
      email: string;
      phone: string;
      message: string;
      serviceType: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.submitContactForm(name, email, phone, message, serviceType);
    },
  });
}
