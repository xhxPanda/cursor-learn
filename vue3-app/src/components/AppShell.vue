<script setup lang="ts">
import { computed, reactive, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

type NavChild = {
  label: string;
  path?: string;
};

type NavItem = {
  label: string;
  icon: string;
  path?: string;
  children?: NavChild[];
};

const props = defineProps<{
  breadcrumb: string;
}>();

const route = useRoute();
const router = useRouter();

const navMenu: NavItem[] = [
  { label: "Dashboard", icon: "📊", path: "/dashboard" },
  { label: "Review", icon: "🗂", children: [{ label: "Review List" }] },
  {
    label: "User Center",
    icon: "👤",
    children: [{ label: "Overview" }, { label: "Roles" }]
  },
  {
    label: "Live Rooms",
    icon: "🎥",
    children: [
      { label: "Room Center", path: "/rooms" },
      { label: "Room Pin" },
      { label: "Room Tag" }
    ]
  },
  {
    label: "Order Center",
    icon: "📄",
    children: [{ label: "Orders" }, { label: "Refunds" }]
  },
  {
    label: "App Configurations",
    icon: "⚙️",
    children: [{ label: "General" }, { label: "Themes" }]
  },
  {
    label: "Gift&Effect Center",
    icon: "🎁",
    children: [{ label: "Gifts" }, { label: "Effects" }]
  },
  { label: "Payment", icon: "💳", children: [{ label: "Channels" }] },
  { label: "Coin Seller", icon: "🪙", children: [{ label: "Vendors" }] },
  { label: "User Award", icon: "🏅", children: [{ label: "Badges" }] },
  { label: "Invitation Rebate", icon: "💼", children: [{ label: "Programs" }] },
  { label: "Tools", icon: "🛠", children: [{ label: "Toolbox" }] },
  { label: "Setting", icon: "🔧", children: [{ label: "Preferences" }] },
  { label: "Account Center", icon: "👥", children: [{ label: "Accounts" }] },
  { label: "AuditCenter", icon: "📝", children: [{ label: "Logs" }] }
];

const navExpanded = reactive<Record<string, boolean>>(
  Object.fromEntries(navMenu.filter((item) => item.children?.length).map((item) => [item.label, false]))
);

watch(
  () => route.path,
  (newPath) => {
    const parent = navMenu.find((item) => item.children?.some((child) => child.path === newPath));
    if (parent) {
      navExpanded[parent.label] = true;
    }
  },
  { immediate: true }
);

function toggleSection(label: string) {
  navExpanded[label] = !navExpanded[label];
}

function navigate(path?: string) {
  if (path) {
    router.push(path);
  }
}

function handleItemClick(item: NavItem) {
  if (item.children?.length) {
    toggleSection(item.label);
  } else {
    navigate(item.path);
  }
}

function isChildActive(child: NavChild) {
  return !!child.path && route.path === child.path;
}

function isItemActive(item: NavItem) {
  return !!item.path && route.path === item.path;
}

const breadcrumbText = computed(() => props.breadcrumb);
</script>

<template>
  <div class="app-shell">
    <aside class="sidebar">
      <div class="brand">
        <span class="brand-icon">B</span>
        <span class="brand-text">Boomlive OMS</span>
      </div>

      <nav class="sidebar-nav">
        <section v-for="item in navMenu" :key="item.label" class="nav-entry">
          <button
            class="nav-entry__trigger"
            type="button"
            :class="{ active: isItemActive(item) }"
            @click="handleItemClick(item)"
          >
            <span class="nav-entry__icon">{{ item.icon }}</span>
            <span class="nav-entry__label">{{ item.label }}</span>
            <span
              v-if="item.children?.length"
              class="nav-entry__arrow"
              :class="{ expanded: navExpanded[item.label] }"
            />
          </button>
          <div v-if="item.children?.length" class="nav-entry__children" v-show="navExpanded[item.label]">
            <a
              v-for="child in item.children"
              :key="child.label"
              class="nav-link"
              :class="{ active: isChildActive(child) }"
              href="#"
              @click.prevent="navigate(child.path)"
            >
              {{ child.label }}
            </a>
          </div>
        </section>
      </nav>
    </aside>

    <section class="content-panel">
      <header class="top-bar">
        <div class="breadcrumb">
          <span class="breadcrumb__icon">≡</span>
          <span>{{ breadcrumbText }}</span>
        </div>
        <div class="activity">
          <span class="activity-label">Activity</span>
          <span class="avatar">B</span>
          <span class="username">xy ▾</span>
        </div>
      </header>

      <slot />
    </section>
  </div>
</template>

<style scoped>
.app-shell {
  display: grid;
  grid-template-columns: 240px 1fr;
  min-height: 100vh;
  width: 100%;
  background: #f4f6fb;
  color: #0f172a;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

.sidebar {
  background: #2f3647;
  color: #cbd5f5;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 600;
  font-size: 1.1rem;
}

.brand-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #0ea5e9;
  font-weight: 700;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.nav-entry {
  display: flex;
  flex-direction: column;
}

.nav-entry__trigger {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  border: none;
  background: transparent;
  color: #cbd5f5;
  padding: 0.45rem 0.6rem;
  border-radius: 0.6rem;
  cursor: pointer;
  transition: background 0.2s ease;
}

.nav-entry__trigger.active {
  background: rgba(20, 184, 166, 0.25);
  color: #ecfeff;
}

.nav-entry__trigger:hover {
  background: rgba(255, 255, 255, 0.08);
}

.nav-entry__icon {
  width: 1.5rem;
  text-align: center;
  font-size: 1rem;
}

.nav-entry__label {
  flex: 1;
  text-align: left;
  font-weight: 500;
  font-size: 0.95rem;
}

.nav-entry__arrow {
  width: 0.7rem;
  height: 0.7rem;
  border-right: 2px solid rgba(255, 255, 255, 0.6);
  border-bottom: 2px solid rgba(255, 255, 255, 0.6);
  transform: rotate(45deg);
  transition: transform 0.2s ease;
}

.nav-entry__arrow.expanded {
  transform: rotate(225deg);
}

.nav-entry__children {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding-left: 2.25rem;
  margin-top: 0.25rem;
}

.nav-link {
  display: block;
  padding: 0.4rem 0.5rem;
  border-radius: 0.5rem;
  color: #9da7c2;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}

.nav-link.active {
  background: rgba(20, 184, 166, 0.25);
  color: #ecfeff;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #e5e7eb;
}

.content-panel {
  --panel-horizontal-padding: clamp(2rem, 4vw, 4rem);
  --panel-top-padding: 2rem;
  padding: var(--panel-top-padding) var(--panel-horizontal-padding) 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #20bfa9;
  color: #fff;
  padding: 1rem 1.5rem;
  margin-left: calc(-1 * var(--panel-horizontal-padding));
  margin-right: calc(-1 * var(--panel-horizontal-padding));
  margin-top: calc(-1 * var(--panel-top-padding));
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 600;
}

.breadcrumb__icon {
  font-size: 1.2rem;
}

.activity {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.activity-label {
  font-size: 0.9rem;
  opacity: 0.9;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  background: #0f172a;
  font-weight: 700;
}
</style>

