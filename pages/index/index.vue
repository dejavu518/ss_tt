<template>
	<view class="container">
		<!-- Curved Header Background -->
		<view class="header-bg"></view>
		
		<!-- Header Content -->
		<view class="header-content">
			<view class="top-bar">
				<text class="time">9:41</text>
				<view class="status-icons">
					<text class="icon">📶</text>
					<text class="icon">🔋</text>
				</view>
			</view>
			
			<view class="pet-profile">
				<view class="avatar-wrapper">
					<image class="avatar" src="/static/pet-avatar-default.png" mode="aspectFill"></image>
				</view>
				<text class="pet-name">Momo & Noodle</text>
			</view>
		</view>

		<!-- Quick Actions -->
		<view class="quick-actions">
			<view class="action-item" @click="navTo('/pages/health/reminders')">
				<view class="icon-box health-bg">
					<text class="action-icon">❤️</text>
				</view>
				<text class="action-text">Health</text>
			</view>
			<view class="action-item" @click="navTo('/pages/diary/add')">
				<view class="icon-box diary-bg">
					<text class="action-icon">📒</text>
				</view>
				<text class="action-text">Diary</text>
			</view>
			<view class="action-item" @click="navTo('/pages/health/reminders')">
				<view class="icon-box vaccine-bg">
					<text class="action-icon">💉</text>
				</view>
				<text class="action-text">Vaccine</text>
			</view>
			<view class="action-item" @click="navTo('/pages/map/vet-map')">
				<view class="icon-box vet-bg">
					<text class="action-icon">👨‍⚕️</text>
				</view>
				<text class="action-text">Vet</text>
			</view>
		</view>

		<!-- Dashboard Grid -->
		<view class="dashboard-grid">
			<!-- Today's Tasks Card -->
			<view class="grid-card task-card">
				<text class="card-title">Today's Tasks</text>
				<view class="task-list">
					<view class="task-row">
						<checkbox class="round-checkbox" :checked="false" color="#8ec5fc" style="transform:scale(0.7)" />
						<text class="task-name">Feed</text>
						<text class="task-emoji">🥣</text>
					</view>
					<view class="task-row">
						<checkbox class="round-checkbox" :checked="false" color="#8ec5fc" style="transform:scale(0.7)" />
						<text class="task-name">Walk</text>
						<text class="task-emoji">🐕</text>
					</view>
					<view class="task-row">
						<checkbox class="round-checkbox" :checked="false" color="#8ec5fc" style="transform:scale(0.7)" />
						<text class="task-name">Play</text>
						<text class="task-emoji">🐈</text>
					</view>
				</view>
			</view>

			<!-- Pet Calendar Card -->
			<view class="grid-card calendar-card">
				<text class="card-title">Pet Calendar</text>
				<view class="mini-calendar">
					<view class="cal-header">
						<text v-for="d in ['S','M','T','W','T','F','S']" :key="d" class="cal-day-name">{{d}}</text>
					</view>
					<view class="cal-body">
						<text class="cal-date empty"></text>
						<text class="cal-date empty"></text>
						<view class="cal-date active">1</view>
						<text class="cal-date">2</text>
						<text class="cal-date">3</text>
						<text class="cal-date">4</text>
						<text class="cal-date">5</text>
						<text class="cal-date">6</text>
						<text class="cal-date">7</text>
						<text class="cal-date">8</text>
						<text class="cal-date">9</text>
						<text class="cal-date">10</text>
						<text class="cal-date">11</text>
						<text class="cal-date">12</text>
						<text class="cal-date">13</text>
						<text class="cal-date">14</text>
						<text class="cal-date">15</text>
						<text class="cal-date">16</text>
						<text class="cal-date">17</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {}
		},
		methods: {
			navTo(url) {
				uni.navigateTo({
					url: url
				});
			}
		}
	}
</script>

<style lang="scss">
	.container {
		background-color: #fdfbf7;
		min-height: 100vh;
		position: relative;
	}

	.header-bg {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 350rpx;
		background-color: #8ec5fc;
		border-bottom-left-radius: 50% 40rpx;
		border-bottom-right-radius: 50% 40rpx;
		z-index: 0;
	}

	.header-content {
		position: relative;
		z-index: 1;
		padding: 40rpx 30rpx 0;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.top-bar {
		width: 100%;
		display: flex;
		justify-content: space-between;
		margin-bottom: 20rpx;
		color: #333;
		font-weight: bold;
		font-size: 28rpx;
	}

	.pet-profile {
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-top: 20rpx;
	}

	.avatar-wrapper {
		width: 160rpx;
		height: 160rpx;
		border-radius: 50%;
		background-color: #fff;
		padding: 8rpx;
		box-shadow: 0 4rpx 10rpx rgba(0,0,0,0.1);
		margin-bottom: 20rpx;
	}

	.avatar {
		width: 100%;
		height: 100%;
		border-radius: 50%;
	}

	.pet-name {
		font-size: 36rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 40rpx;
	}

	.quick-actions {
		position: relative;
		z-index: 1;
		display: flex;
		justify-content: space-around;
		padding: 0 30rpx;
		margin-bottom: 40rpx;
	}

	.action-item {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.icon-box {
		width: 110rpx;
		height: 110rpx;
		border-radius: 30rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 16rpx;
		box-shadow: 0 4rpx 8rpx rgba(0,0,0,0.05);
	}

	.action-icon {
		font-size: 50rpx;
	}

	.health-bg { background-color: #aeddfc; }
	.diary-bg { background-color: #ffe0b2; }
	.vaccine-bg { background-color: #c8e6c9; }
	.vet-bg { background-color: #ffcdd2; }

	.action-text {
		font-size: 26rpx;
		color: #555;
		font-weight: 500;
	}

	.dashboard-grid {
		display: flex;
		justify-content: space-between;
		padding: 0 30rpx;
	}

	.grid-card {
		width: 47%;
		background-color: #fff;
		border-radius: 30rpx;
		padding: 30rpx;
		box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.05);
		box-sizing: border-box;
	}

	.card-title {
		font-size: 30rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 24rpx;
		display: block;
	}

	.task-list {
		display: flex;
		flex-direction: column;
	}

	.task-row {
		display: flex;
		align-items: center;
		margin-bottom: 24rpx;
	}

	.task-name {
		flex: 1;
		font-size: 28rpx;
		color: #333;
		margin-left: 10rpx;
	}

	.task-emoji {
		font-size: 36rpx;
	}

	.mini-calendar {
		display: flex;
		flex-direction: column;
	}

	.cal-header {
		display: flex;
		justify-content: space-between;
		margin-bottom: 10rpx;
	}

	.cal-day-name {
		font-size: 20rpx;
		color: #999;
		width: 30rpx;
		text-align: center;
	}

	.cal-body {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
	}

	.cal-date {
		width: 30rpx;
		height: 30rpx;
		line-height: 30rpx;
		text-align: center;
		font-size: 22rpx;
		color: #333;
		margin-bottom: 10rpx;
	}

	.cal-date.active {
		background-color: #8ec5fc;
		color: #fff;
		border-radius: 50%;
	}
	
	.cal-date.empty {
		visibility: hidden;
	}
</style>
