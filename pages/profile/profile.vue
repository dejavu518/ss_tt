<template>
	<view class="container">
		<!-- Pet Info Card -->
		<view class="profile-card card">
			<view class="profile-header">
				<image class="profile-avatar" src="/static/pet-avatar-default.png" mode="aspectFill"></image>
				<view class="profile-details">
					<view class="name-row">
						<text class="pet-name">Momo</text>
						<text class="gender-icon">♂</text>
					</view>
					<text class="pet-breed">品种：金毛巡回犬</text>
					<text class="pet-age">年龄：2岁3个月</text>
				</view>
				<view class="edit-btn">编辑</view>
			</view>
		</view>

		<!-- Tabs -->
		<view class="tabs">
			<view class="tab-item" :class="{ active: currentTab === 0 }" @click="currentTab = 0">基本信息</view>
			<view class="tab-item" :class="{ active: currentTab === 1 }" @click="currentTab = 1">健康记录</view>
			<view class="tab-item" :class="{ active: currentTab === 2 }" @click="currentTab = 2">成长曲线</view>
		</view>

		<!-- Content Area -->
		<view class="content-area">
			<!-- Health Records (Tab 1) -->
			<view v-if="currentTab === 1">
				<view class="record-item card">
					<view class="record-icon vaccine">💉</view>
					<view class="record-info">
						<text class="record-title">狂犬疫苗接种</text>
						<text class="record-date">2023-10-15</text>
					</view>
					<text class="record-status">已完成</text>
				</view>
				<view class="record-item card">
					<view class="record-icon deworm">💊</view>
					<view class="record-info">
						<text class="record-title">体内外驱虫</text>
						<text class="record-date">2023-11-01</text>
					</view>
					<text class="record-status">已完成</text>
				</view>
				<view class="record-item card">
					<view class="record-icon checkup">🏥</view>
					<view class="record-info">
						<text class="record-title">常规体检</text>
						<text class="record-date">2023-06-20</text>
					</view>
					<text class="record-status">正常</text>
				</view>
			</view>

			<!-- Basic Info Placeholder (Tab 0) -->
			<view v-if="currentTab === 0" class="placeholder-content card">
				<view class="info-row">
					<text class="label">生日</text>
					<text class="value">2021-08-15</text>
				</view>
				<view class="info-row">
					<text class="label">体重</text>
					<text class="value">28.5 kg</text>
				</view>
				<view class="info-row">
					<text class="label">绝育状态</text>
					<text class="value">已绝育</text>
				</view>
				<view class="info-row">
					<text class="label">芯片号</text>
					<text class="value">900123456789</text>
				</view>
			</view>

			<!-- Growth Chart Placeholder (Tab 2) -->
			<view v-if="currentTab === 2" class="placeholder-content card" style="align-items: center; justify-content: center; height: 300rpx;">
				<text style="color: #999;">📈 成长曲线图表区域</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				currentTab: 1 // Default to Health Records as per prompt emphasis
			}
		},
		methods: {
			
		}
	}
</script>

<style lang="scss">
	.container {
		padding: 20rpx;
	}

	.profile-card {
		background: linear-gradient(135deg, #8ec5fc 0%, #e0c3fc 100%);
		color: #fff;
	}

	.profile-header {
		display: flex;
		align-items: center;
		position: relative;
	}

	.profile-avatar {
		width: 140rpx;
		height: 140rpx;
		border-radius: 50%;
		border: 6rpx solid rgba(255,255,255,0.6);
		margin-right: 30rpx;
		background-color: #fff;
	}

	.profile-details {
		display: flex;
		flex-direction: column;
	}

	.name-row {
		display: flex;
		align-items: center;
		margin-bottom: 10rpx;
	}

	.pet-name {
		font-size: 40rpx;
		font-weight: bold;
		margin-right: 10rpx;
	}

	.gender-icon {
		font-size: 32rpx;
		background: rgba(255,255,255,0.3);
		border-radius: 50%;
		width: 40rpx;
		height: 40rpx;
		text-align: center;
		line-height: 40rpx;
	}

	.pet-breed, .pet-age {
		font-size: 26rpx;
		opacity: 0.9;
		margin-bottom: 6rpx;
	}

	.edit-btn {
		position: absolute;
		top: 0;
		right: 0;
		background: rgba(255,255,255,0.2);
		padding: 10rpx 24rpx;
		border-radius: 30rpx;
		font-size: 24rpx;
	}

	.tabs {
		display: flex;
		justify-content: space-around;
		margin: 30rpx 0;
		background: #fff;
		padding: 10rpx;
		border-radius: 50rpx;
	}

	.tab-item {
		padding: 16rpx 40rpx;
		border-radius: 40rpx;
		font-size: 28rpx;
		color: #666;
		transition: all 0.3s;
	}

	.tab-item.active {
		background-color: var(--primary-color);
		color: #fff;
		font-weight: bold;
		box-shadow: 0 4rpx 10rpx rgba(142, 197, 252, 0.4);
	}

	.record-item {
		display: flex;
		align-items: center;
		padding: 30rpx;
		margin-bottom: 20rpx;
	}

	.record-icon {
		width: 80rpx;
		height: 80rpx;
		border-radius: 20rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 36rpx;
		margin-right: 24rpx;
	}

	.vaccine { background-color: #e3f2fd; color: #2196f3; }
	.deworm { background-color: #f3e5f5; color: #9c27b0; }
	.checkup { background-color: #e8f5e9; color: #4caf50; }

	.record-info {
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	.record-title {
		font-size: 30rpx;
		font-weight: 500;
		color: #333;
	}

	.record-date {
		font-size: 24rpx;
		color: #999;
		margin-top: 6rpx;
	}

	.record-status {
		font-size: 26rpx;
		color: #888;
		background: #f5f5f5;
		padding: 6rpx 16rpx;
		border-radius: 10rpx;
	}

	.info-row {
		display: flex;
		justify-content: space-between;
		padding: 20rpx 0;
		border-bottom: 1px solid #f0f0f0;
	}

	.info-row:last-child {
		border-bottom: none;
	}

	.info-row .label {
		color: #888;
	}

	.info-row .value {
		font-weight: 500;
		color: #333;
	}
</style>
