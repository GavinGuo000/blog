<script setup lang="ts">
// 论文数据：新增论文时在此追加条目
interface Publication {
  title: string
  authors: string
  venue: string
  year: string
  doi?: string
  abstract?: string
  pdf?: string
  code?: string
  status?: 'published' | 'submitted' | 'in-preparation'
}

const publications: Publication[] = [
  {
    title: 'MS-MoE: Multi-Scale Mixture of Experts for Long-Term Time Series Forecasting',
    authors: 'Gavin, et al.',
    venue: '期刊/会议名称（待补充）',
    year: '2026',
    abstract:
      '提出多尺度混合专家（MS-MoE）架构，通过多尺度时序特征分解与专家路由机制，提升长期时间序列预测精度。（摘要待补充）',
    status: 'in-preparation'
  },
  {
    title: 'AiderVer-KE: Multi-Agent Framework for Automated Knowledge Graph Construction',
    authors: 'Gavin, et al.',
    venue: '期刊/会议名称（待补充）',
    year: '2026',
    abstract:
      '提出基于多智能体协作的知识图谱自动构建框架 AiderVer-KE，覆盖实体抽取、关系抽取与知识融合全流程。（摘要待补充）',
    status: 'submitted'
  }
]

const statusText: Record<string, string> = {
  published: '已发表',
  submitted: '投稿中',
  'in-preparation': '撰写中'
}
</script>

<template>
  <div class="pub-list">
    <div v-for="(pub, i) in publications" :key="i" class="pub-item">
      <h4>{{ pub.title }}</h4>
      <div class="venue">
        {{ pub.venue }} · {{ pub.year }}
        <span v-if="pub.status" class="tag">{{ statusText[pub.status] }}</span>
      </div>
      <div class="authors">{{ pub.authors }}</div>
      <p v-if="pub.abstract" class="abstract">{{ pub.abstract }}</p>
      <div class="pub-links">
        <a v-if="pub.doi" :href="`https://doi.org/${pub.doi}`" target="_blank" rel="noreferrer">DOI</a>
        <a v-if="pub.pdf" :href="pub.pdf" target="_blank" rel="noreferrer">论文 PDF</a>
        <a v-if="pub.code" :href="pub.code" target="_blank" rel="noreferrer">GitHub 代码</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pub-item .tag {
  margin-left: 8px;
}
</style>
