<template>
  <div class="office-analytics">
    <!-- Office Statistics Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div 
        v-for="office in officeStats" 
        :key="office.name"
        class="glass-card p-4 border-2 transition-all duration-300"
        :class="getOfficeBorderClass(office.name)"
      >
        <div class="flex items-center space-x-3 mb-3">
          <div 
            class="w-10 h-10 rounded-lg flex items-center justify-center"
            :class="getOfficeIconBgClass(office.name)"
          >
            <span class="text-xl">{{ office.emoji }}</span>
          </div>
          <div>
            <div class="font-bold text-primary-dark">{{ office.name }}</div>
            <div class="text-xs text-secondary">Office</div>
          </div>
        </div>
        <div class="space-y-2">
          <div class="flex justify-between items-center">
            <span class="text-sm text-secondary">Waiting</span>
            <span class="text-lg font-bold" :class="getWaitingTextClass(office.waiting)">{{ office.waiting }}</span>
          </div>
          <div class="flex justify-between items-center">
            <span class="text-sm text-secondary">Served</span>
            <span class="text-lg font-bold text-green-600">{{ office.served }}</span>
          </div>
          <div class="flex justify-between items-center">
            <span class="text-sm text-secondary">Total</span>
            <span class="text-lg font-bold text-blue-600">{{ office.waiting + office.served }}</span>
          </div>
        </div>
        <!-- Rank Badge -->
        <div 
          class="mt-3 text-center py-1 px-2 rounded-full text-xs font-bold"
          :class="getRankBadgeClass(office.rank)"
        >
          #{{ office.rank }} Busiest
        </div>
      </div>
    </div>

    <!-- Bar Chart - Patients per Office -->
    <div class="glass-card p-6 mb-6">
      <h4 class="text-lg font-bold text-primary-dark mb-4 flex items-center">
        <span class="mr-2">📊</span>
        Office Traffic Comparison
      </h4>
      
      <div class="space-y-4">
        <div v-for="office in officeStats" :key="office.name" class="space-y-1">
          <div class="flex justify-between text-sm">
            <span class="flex items-center space-x-2">
              <span>{{ office.emoji }}</span>
              <span class="font-medium">{{ office.name }}</span>
            </span>
            <span class="text-secondary">{{ office.waiting + office.served }} total</span>
          </div>
          <div class="relative h-8 bg-gray-100 rounded-lg overflow-hidden">
            <div 
              class="absolute top-0 left-0 h-full rounded-lg transition-all duration-500"
              :class="getOfficeChartBgClass(office.name)"
              :style="{ width: getBarWidth(office.waiting + office.served) + '%' }"
            ></div>
            <div class="absolute inset-0 flex items-center justify-end pr-3">
              <span class="text-xs font-bold text-white drop-shadow">
                {{ Math.round(getBarWidth(office.waiting + office.served)) }}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Waiting vs Served Pie Chart -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Pie Chart -->
      <div class="glass-card p-6">
        <h4 class="text-lg font-bold text-primary-dark mb-4 flex items-center">
          <span class="mr-2">🥧</span>
          Patient Distribution
        </h4>
        
        <div class="flex items-center justify-center">
          <!-- Simple SVG Pie Chart -->
          <svg viewBox="0 0 100 100" class="w-48 h-48">
            <!-- Total Served (Green) -->
            <circle 
              cx="50" 
              cy="50" 
              r="40" 
              fill="transparent"
              stroke="#22c55e"
              stroke-width="20"
              :stroke-dasharray="getPieServedDash"
              stroke-dashoffset="0"
              transform="rotate(-90 50 50)"
            />
            <!-- Total Waiting (Yellow) -->
            <circle 
              cx="50" 
              cy="50" 
              r="40" 
              fill="transparent"
              stroke="#eab308"
              stroke-width="20"
              :stroke-dasharray="getPieWaitingDash"
              :stroke-dashoffset="getPieWaitingOffset"
              transform="rotate(-90 50 50)"
            />
          </svg>
        </div>
        
        <div class="flex justify-center space-x-6 mt-4">
          <div class="flex items-center space-x-2">
            <div class="w-4 h-4 rounded-full bg-green-500"></div>
            <span class="text-sm">Served ({{ totalServed }})</span>
          </div>
          <div class="flex items-center space-x-2">
            <div class="w-4 h-4 rounded-full bg-yellow-500"></div>
            <span class="text-sm">Waiting ({{ totalWaiting }})</span>
          </div>
        </div>
      </div>

      <!-- Office Ranking Chart -->
      <div class="glass-card p-6">
        <h4 class="text-lg font-bold text-primary-dark mb-4 flex items-center">
          <span class="mr-2">🏆</span>
          Office Rankings
        </h4>
        
        <div class="space-y-3">
          <div 
            v-for="(office, index) in sortedByTotal" 
            :key="office.name"
            class="flex items-center space-x-3 p-2 rounded-lg transition-all duration-300"
            :class="getRankRowClass(index)"
          >
            <div 
              class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
              :class="getRankNumberClass(index)"
            >
              {{ index + 1 }}
            </div>
            <span class="text-xl">{{ office.emoji }}</span>
            <div class="flex-1">
              <div class="font-medium text-primary-dark">{{ office.name }}</div>
              <div class="text-xs text-secondary">{{ office.waiting + office.served }} patients</div>
            </div>
            <div class="text-right">
              <div class="text-lg font-bold" :class="getOfficeTextClass(office.name)">
                {{ office.waiting + office.served }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Summary Stats -->
    <div class="glass-card p-6 mt-6">
      <h4 class="text-lg font-bold text-primary-dark mb-4 flex items-center">
        <span class="mr-2">📈</span>
        Daily Summary
      </h4>
      
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="text-center p-4 bg-blue-50 rounded-lg">
          <div class="text-3xl font-bold text-blue-600">{{ totalWaiting }}</div>
          <div class="text-sm text-secondary">Patients Waiting</div>
        </div>
        <div class="text-center p-4 bg-green-50 rounded-lg">
          <div class="text-3xl font-bold text-green-600">{{ totalServed }}</div>
          <div class="text-sm text-secondary">Patients Served</div>
        </div>
        <div class="text-center p-4 bg-purple-50 rounded-lg">
          <div class="text-3xl font-bold text-purple-600">{{ totalPatients }}</div>
          <div class="text-sm text-secondary">Total Patients</div>
        </div>
        <div class="text-center p-4 bg-orange-50 rounded-lg">
          <div class="text-3xl font-bold text-orange-600">{{ busiestOffice }}</div>
          <div class="text-sm text-secondary">Busiest Office</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  queueCounts: {
    type: Object,
    required: true
  }
})

// Office configuration with emojis
const officeConfig = {
  Billing: { emoji: '💰', color: 'blue' },
  Claims: { emoji: '📋', color: 'green' },
  Admitting: { emoji: '🏥', color: 'purple' },
  Cashier: { emoji: '💵', color: 'orange' }
}

// Build office stats array
const officeStats = computed(() => {
  const offices = Object.keys(props.queueCounts)
  return offices.map(name => {
    const data = props.queueCounts[name] || { waiting: 0, served: 0 }
    return {
      name,
      emoji: officeConfig[name]?.emoji || '🏢',
      waiting: data.waiting || 0,
      served: data.served || 0,
      total: (data.waiting || 0) + (data.served || 0)
    }
  }).sort((a, b) => b.total - a.total) // Sort by total (busiest first)
    .map((office, index) => ({ ...office, rank: index + 1 }))
})

// Sort by waiting only
const sortedByWaiting = computed(() => {
  return [...officeStats.value].sort((a, b) => b.waiting - a.waiting)
})

// Sort by total
const sortedByTotal = computed(() => {
  return officeStats.value
})

// Total counts
const totalWaiting = computed(() => {
  return officeStats.value.reduce((sum, o) => sum + o.waiting, 0)
})

const totalServed = computed(() => {
  return officeStats.value.reduce((sum, o) => sum + o.served, 0)
})

const totalPatients = computed(() => {
  return totalWaiting.value + totalServed.value
})

// Busiest office (by total)
const busiestOffice = computed(() => {
  return officeStats.value[0]?.emoji + ' ' + officeStats.value[0]?.name || 'N/A'
})

// Bar chart helper - calculate width percentage
const getBarWidth = (value) => {
  const max = Math.max(...officeStats.value.map(o => o.total))
  if (max === 0) return 0
  return (value / max) * 100
}

// Pie chart helpers
const circumference = 2 * Math.PI * 40 // r=40
const total = totalPatients.value || 1

const getPieServedDash = computed(() => {
  const servedRatio = totalServed.value / total
  return `${servedRatio * circumference} ${circumference}`
})

const getPieWaitingDash = computed(() => {
  const waitingRatio = totalWaiting.value / total
  return `${waitingRatio * circumference} ${circumference}`
})

const getPieWaitingOffset = computed(() => {
  const servedRatio = totalServed.value / total
  return `-${servedRatio * circumference}`
})

// Styling helpers
const getOfficeBorderClass = (officeName) => {
  const classes = {
    Billing: 'border-blue-300',
    Claims: 'border-green-300',
    Admitting: 'border-purple-300',
    Cashier: 'border-orange-300'
  }
  return classes[officeName] || 'border-gray-300'
}

const getOfficeIconBgClass = (officeName) => {
  const classes = {
    Billing: 'bg-blue-100 text-blue-600',
    Claims: 'bg-green-100 text-green-600',
    Admitting: 'bg-purple-100 text-purple-600',
    Cashier: 'bg-orange-100 text-orange-600'
  }
  return classes[officeName] || 'bg-gray-100 text-gray-600'
}

const getOfficeChartBgClass = (officeName) => {
  const classes = {
    Billing: 'bg-blue-500',
    Claims: 'bg-green-500',
    Admitting: 'bg-purple-500',
    Cashier: 'bg-orange-500'
  }
  return classes[officeName] || 'bg-gray-500'
}

const getOfficeTextClass = (officeName) => {
  const classes = {
    Billing: 'text-blue-600',
    Claims: 'text-green-600',
    Admitting: 'text-purple-600',
    Cashier: 'text-orange-600'
  }
  return classes[officeName] || 'text-gray-600'
}

const getWaitingTextClass = (waiting) => {
  if (waiting < 5) return 'text-green-600'
  if (waiting < 10) return 'text-yellow-600'
  return 'text-red-600'
}

const getRankBadgeClass = (rank) => {
  if (rank === 1) return 'bg-yellow-100 text-yellow-800'
  if (rank === 2) return 'bg-gray-100 text-gray-700'
  if (rank === 3) return 'bg-orange-100 text-orange-800'
  return 'bg-gray-50 text-gray-500'
}

const getRankRowClass = (index) => {
  if (index === 0) return 'bg-yellow-50'
  if (index === 1) return 'bg-gray-50'
  return ''
}

const getRankNumberClass = (index) => {
  if (index === 0) return 'bg-yellow-400 text-yellow-900'
  if (index === 1) return 'bg-gray-300 text-gray-700'
  if (index === 2) return 'bg-orange-400 text-orange-900'
  return 'bg-gray-200 text-gray-600'
}
</script>

<style scoped>
.office-analytics {
  width: 100%;
}
</style>

