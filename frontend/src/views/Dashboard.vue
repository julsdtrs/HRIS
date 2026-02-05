<template>
  <DashboardLayout>
    <div class="space-y-6">
      <!-- Executive Overview -->
      <section>
        <h2 class="mb-4 text-lg font-semibold text-slate-800">Executive Overview</h2>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p class="text-sm font-medium text-slate-500">Headcount</p>
            <p class="mt-1 text-2xl font-bold text-slate-800">—</p>
            <p class="mt-1 text-xs text-slate-400">Total active employees</p>
          </div>
          <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p class="text-sm font-medium text-slate-500">Attrition (YTD)</p>
            <p class="mt-1 text-2xl font-bold text-slate-800">—</p>
            <p class="mt-1 text-xs text-slate-400">Voluntary & involuntary</p>
          </div>
          <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p class="text-sm font-medium text-slate-500">Hiring (MTD)</p>
            <p class="mt-1 text-2xl font-bold text-slate-800">—</p>
            <p class="mt-1 text-xs text-slate-400">New hires this month</p>
          </div>
          <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p class="text-sm font-medium text-slate-500">Attendance Today</p>
            <p class="mt-1 text-2xl font-bold text-slate-800">—</p>
            <p class="mt-1 text-xs text-slate-400">Present / Expected</p>
          </div>
        </div>
      </section>

      <!-- HR KPIs row -->
      <section>
        <h2 class="mb-4 text-lg font-semibold text-slate-800">HR KPIs</h2>
        <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p class="text-sm text-slate-500">Headcount, Attrition, Hiring metrics will be loaded from Laravel API.</p>
        </div>
      </section>

      <!-- Attendance Summary & Payroll Snapshot -->
      <div class="grid gap-6 lg:grid-cols-2">
        <section class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 class="mb-3 text-lg font-semibold text-slate-800">Attendance Summary</h2>
          <p class="text-sm text-slate-500">Daily time records and attendance reports will appear here.</p>
        </section>
        <section class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 class="mb-3 text-lg font-semibold text-slate-800">Payroll Snapshot</h2>
          <p class="text-sm text-slate-500">Current period payroll summary from API.</p>
        </section>
      </div>

      <!-- Compliance Alerts & Announcements -->
      <div class="grid gap-6 lg:grid-cols-2">
        <section class="rounded-xl border border-amber-200 bg-amber-50/50 p-5">
          <h2 class="mb-3 text-lg font-semibold text-slate-800">Compliance Alerts</h2>
          <p class="text-sm text-slate-600">No active alerts. Connect backend for statutory deadlines (SSS, PhilHealth, BIR).</p>
        </section>
        <section class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 class="mb-3 text-lg font-semibold text-slate-800">Announcements & Notices</h2>
          <p class="text-sm text-slate-500">Company announcements from API.</p>
        </section>
      </div>

      <!-- Quick Actions -->
      <section>
        <h2 class="mb-4 text-lg font-semibold text-slate-800">Quick Actions</h2>
        <div class="flex flex-wrap gap-3">
          <router-link
            :to="{ name: 'employee-master' }"
            class="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
          >
            Add Employee
          </router-link>
          <router-link
            :to="{ name: 'leave-application' }"
            class="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
          >
            Apply Leave
          </router-link>
          <router-link
            :to="{ name: 'payroll-generation' }"
            class="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
          >
            Run Payroll
          </router-link>
          <router-link
            :to="{ name: 'dtr' }"
            class="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
          >
            View DTR
          </router-link>
        </div>
      </section>
    </div>
  </DashboardLayout>
</template>

<script setup>
import DashboardLayout from '@/layouts/DashboardLayout.vue'
</script>
