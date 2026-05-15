import { logoutAdminAction } from "../actions";

export function AdminLogoutButton() {
  return (
    <form action={logoutAdminAction}>
      <button
        type="submit"
        className="rounded-full border border-edge px-5 py-3 text-[14px] font-medium text-text-secondary transition-colors duration-300 hover:border-edge-strong hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Log out
      </button>
    </form>
  );
}
