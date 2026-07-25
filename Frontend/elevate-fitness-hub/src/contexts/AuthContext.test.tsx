import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, waitFor, act, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import ProtectedRoute from "@/app/guards/ProtectedRoute";
import PublicLayout from "@/layouts/PublicLayout";
import { ApiError } from "@/lib/api/apiClient";
import type { AuthUser } from "@/lib/auth/types";

const storedUser: AuthUser = {
  id: 1,
  email: "member@example.com",
  role: "member",
  first_name: "Ada",
  last_name: "Lovelace",
  avatar_url: null,
};

vi.mock("@/features/auth/services/laravelAuthService", () => ({
  fetchCurrentUser: vi.fn(),
  logoutFromLaravel: vi.fn(),
}));

import {
  fetchCurrentUser,
  logoutFromLaravel,
} from "@/features/auth/services/laravelAuthService";

const mockedFetchCurrentUser = vi.mocked(fetchCurrentUser);
const mockedLogoutFromLaravel = vi.mocked(logoutFromLaravel);

function AuthProbe() {
  const auth = useAuth();

  return (
    <div>
      <span data-testid="initializing">{String(auth.isInitializing)}</span>
      <span data-testid="authenticated">{String(auth.isAuthenticated)}</span>
      <span data-testid="token">{auth.token ?? ""}</span>
      <span data-testid="email">{auth.user?.email ?? ""}</span>
      <button type="button" onClick={() => auth.clearAuth()}>
        clear
      </button>
    </div>
  );
}

function renderWithAuth(ui: React.ReactNode, initialPath = "/") {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <AuthProvider>{ui}</AuthProvider>
    </MemoryRouter>
  );
}

describe("AuthProvider persistence", () => {
  beforeEach(() => {
    localStorage.clear();
    mockedFetchCurrentUser.mockReset();
    mockedLogoutFromLaravel.mockReset();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it("completes initialization as guest when no token is stored", async () => {
    renderWithAuth(<AuthProbe />);

    await waitFor(() => {
      expect(screen.getByTestId("initializing").textContent).toBe("false");
    });

    expect(mockedFetchCurrentUser).not.toHaveBeenCalled();
    expect(screen.getByTestId("authenticated").textContent).toBe("false");
    expect(screen.getByTestId("token").textContent).toBe("");
  });

  it("restores authenticated state when /me returns 200", async () => {
    localStorage.setItem("token", "valid-token");
    localStorage.setItem("user", JSON.stringify(storedUser));
    mockedFetchCurrentUser.mockResolvedValue({
      user: {
        ...storedUser,
        first_name: "Updated",
      },
    });

    renderWithAuth(<AuthProbe />);

    await waitFor(() => {
      expect(screen.getByTestId("initializing").textContent).toBe("false");
    });

    expect(screen.getByTestId("authenticated").textContent).toBe("true");
    expect(screen.getByTestId("token").textContent).toBe("valid-token");
    expect(screen.getByTestId("email").textContent).toBe(storedUser.email);
    expect(localStorage.getItem("token")).toBe("valid-token");
    expect(JSON.parse(localStorage.getItem("user")!).first_name).toBe("Updated");
  });

  it("clears auth when /me returns 401", async () => {
    localStorage.setItem("token", "expired-token");
    localStorage.setItem("user", JSON.stringify(storedUser));
    mockedFetchCurrentUser.mockRejectedValue(
      new ApiError("Unauthenticated", 401)
    );

    renderWithAuth(<AuthProbe />);

    await waitFor(() => {
      expect(screen.getByTestId("initializing").textContent).toBe("false");
    });

    expect(screen.getByTestId("authenticated").textContent).toBe("false");
    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("user")).toBeNull();
  });

  it("clears auth when /me returns 403", async () => {
    localStorage.setItem("token", "forbidden-token");
    localStorage.setItem("user", JSON.stringify(storedUser));
    mockedFetchCurrentUser.mockRejectedValue(new ApiError("Forbidden", 403));

    renderWithAuth(<AuthProbe />);

    await waitFor(() => {
      expect(screen.getByTestId("initializing").textContent).toBe("false");
    });

    expect(screen.getByTestId("authenticated").textContent).toBe("false");
    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("user")).toBeNull();
  });

  it("keeps stored auth when /me fails with a network error", async () => {
    localStorage.setItem("token", "valid-token");
    localStorage.setItem("user", JSON.stringify(storedUser));
    mockedFetchCurrentUser.mockRejectedValue(new TypeError("Failed to fetch"));

    renderWithAuth(<AuthProbe />);

    await waitFor(() => {
      expect(screen.getByTestId("initializing").textContent).toBe("false");
    });

    expect(screen.getByTestId("authenticated").textContent).toBe("true");
    expect(localStorage.getItem("token")).toBe("valid-token");
    expect(localStorage.getItem("user")).toBe(JSON.stringify(storedUser));
  });

  it("keeps stored auth when /me returns 500", async () => {
    localStorage.setItem("token", "valid-token");
    localStorage.setItem("user", JSON.stringify(storedUser));
    mockedFetchCurrentUser.mockRejectedValue(
      new ApiError("Server error", 500)
    );

    renderWithAuth(<AuthProbe />);

    await waitFor(() => {
      expect(screen.getByTestId("initializing").textContent).toBe("false");
    });

    expect(screen.getByTestId("authenticated").textContent).toBe("true");
    expect(localStorage.getItem("token")).toBe("valid-token");
    expect(localStorage.getItem("user")).toBe(JSON.stringify(storedUser));
  });

  it("keeps stored auth when /me returns 503", async () => {
    localStorage.setItem("token", "valid-token");
    localStorage.setItem("user", JSON.stringify(storedUser));
    mockedFetchCurrentUser.mockRejectedValue(
      new ApiError("Unavailable", 503)
    );

    renderWithAuth(<AuthProbe />);

    await waitFor(() => {
      expect(screen.getByTestId("initializing").textContent).toBe("false");
    });

    expect(screen.getByTestId("authenticated").textContent).toBe("true");
    expect(localStorage.getItem("token")).toBe("valid-token");
  });

  it("clears auth when /me returns an invalid user payload", async () => {
    localStorage.setItem("token", "valid-token");
    localStorage.setItem("user", JSON.stringify(storedUser));
    mockedFetchCurrentUser.mockResolvedValue({
      user: { email: "broken@example.com" } as never,
    });

    renderWithAuth(<AuthProbe />);

    await waitFor(() => {
      expect(screen.getByTestId("initializing").textContent).toBe("false");
    });

    expect(screen.getByTestId("authenticated").textContent).toBe("false");
    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("user")).toBeNull();
  });
});

describe("ProtectedRoute auth initialization", () => {
  beforeEach(() => {
    localStorage.clear();
    mockedFetchCurrentUser.mockReset();
  });

  it("does not redirect while initializing", async () => {
    let resolveMe!: (value: { user: AuthUser }) => void;
    localStorage.setItem("token", "valid-token");
    localStorage.setItem("user", JSON.stringify(storedUser));
    mockedFetchCurrentUser.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveMe = resolve;
        })
    );

    render(
      <MemoryRouter initialEntries={["/member"]}>
        <AuthProvider>
          <Routes>
            <Route element={<ProtectedRoute allowedRoles={["member"]} />}>
              <Route path="/member" element={<div>Member area</div>} />
            </Route>
            <Route path="/login" element={<div>Login page</div>} />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.queryByText("Login page")).not.toBeInTheDocument();
    expect(screen.queryByText("Member area")).not.toBeInTheDocument();

    await act(async () => {
      resolveMe({ user: storedUser });
    });

    await waitFor(() => {
      expect(screen.getByText("Member area")).toBeInTheDocument();
    });
  });
});

describe("PublicLayout auth controls", () => {
  beforeEach(() => {
    localStorage.clear();
    mockedFetchCurrentUser.mockReset();
    mockedLogoutFromLaravel.mockReset();
  });

  it("does not show Login or Logout while initializing", async () => {
    let resolveMe!: (value: { user: AuthUser }) => void;
    localStorage.setItem("token", "valid-token");
    localStorage.setItem("user", JSON.stringify(storedUser));
    mockedFetchCurrentUser.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveMe = resolve;
        })
    );

    render(
      <MemoryRouter initialEntries={["/"]}>
        <AuthProvider>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<div>Home</div>} />
            </Route>
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.queryByRole("button", { name: "Logout" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Log In" })).not.toBeInTheDocument();

    await act(async () => {
      resolveMe({ user: storedUser });
    });

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Logout" })).toBeInTheDocument();
    });
  });

  it("clears local auth on logout even when the API request fails", async () => {
    localStorage.setItem("token", "valid-token");
    localStorage.setItem("user", JSON.stringify(storedUser));
    mockedFetchCurrentUser.mockResolvedValue({ user: storedUser });
    mockedLogoutFromLaravel.mockRejectedValue(new Error("backend down"));

    render(
      <MemoryRouter initialEntries={["/"]}>
        <AuthProvider>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<div>Home</div>} />
            </Route>
            <Route path="/login" element={<div>Login page</div>} />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Logout" })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: "Logout" }));

    await waitFor(() => {
      expect(screen.getByText("Login page")).toBeInTheDocument();
    });

    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("user")).toBeNull();
  });
});
