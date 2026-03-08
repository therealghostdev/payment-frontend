import { useState, useCallback } from "react";
import axiosInstance from "@/lib/axiosInstance";
import { ROUTES, RouteKey } from "@/lib/routes";
import { Payload, ApiState } from "@/utils/types";
import { resolveUrl } from "@/utils/functions/functions";

// ── Types ──────────────────────────────────────────────────────────────────────

type EndpointMethods = {
  [K in RouteKey]: (payload?: Payload) => Promise<ApiState>;
};

// ── URL interpolation helper ───────────────────────────────────────────────────

/**
 * Replaces :param segments in a URL with matching payload values.
 * e.g. resolveUrl("/payment/:id", { id: "123" }) → "/payment/123"
 * The matched keys are removed from the returned payload so they aren't
 * sent again as query params / body.
 */

// ── Hook ───────────────────────────────────────────────────────────────────────

export function useEndpoint<T = unknown>() {
  const [apiState, setApiState] = useState<ApiState<T>>({
    data: null,
    status: null,
    state: "idle",
    error: null,
  });

  /**
   * Core request executor. Reads the route config, decides where the payload
   * goes (body vs params), and updates the shared reactive state.
   */
  const execute = useCallback(
    async (routeKey: RouteKey, payload?: Payload): Promise<ApiState<T>> => {
      const route = ROUTES[routeKey];
      const { resolvedUrl, remainingPayload } = resolveUrl(route.url, payload);

      const isBodyMethod = ["POST", "PUT", "PATCH"].includes(route.method);

      setApiState({ data: null, status: null, state: "loading", error: null });

      try {
        const response = await axiosInstance.request<T>({
          url: resolvedUrl,
          method: route.method,
          // Body methods → data, param methods → params
          ...(isBodyMethod
            ? { data: remainingPayload }
            : { params: remainingPayload }),
        });

        const next: ApiState<T> = {
          data: response.data,
          status: response.status,
          state: "success",
          error: null,
        };
        setApiState(next);
        return next;
      } catch (err: unknown) {
        const axiosErr = err as {
          response?: { status: number; data?: { message?: string } };
          message?: string;
        };

        const next: ApiState<T> = {
          data: null,
          status: axiosErr.response?.status ?? null,
          state: "error",
          error:
            axiosErr.response?.data?.message ??
            axiosErr.message ??
            "An unexpected error occurred",
        };
        setApiState(next);
        return next;
      }
    },
    [],
  );

  /**
   * Returns a proxy object that maps every route key to a callable method.
   *
   * Usage:
   *   const { endpoint, state, data, status } = useEndpoint()
   *   await endpoint().payment({ amount: 100, currency: "USD" })
   *   await endpoint().getPaymentById({ id: "abc-123" })
   */
  const endpoint = useCallback(
    (): EndpointMethods =>
      new Proxy({} as EndpointMethods, {
        get(_, routeKey: string) {
          return (payload?: Payload) => execute(routeKey as RouteKey, payload);
        },
      }),
    [execute],
  );

  return {
    endpoint,
    /** Current reactive state of the last request */
    ...apiState,
    /** Manually reset state back to idle */
    reset: () =>
      setApiState({ data: null, status: null, state: "idle", error: null }),
  };
}
