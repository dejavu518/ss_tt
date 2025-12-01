<template>
	<view class="container">
		<!-- Calendar Section -->
		<view class="calendar-card card">
			<view class="calendar-header">
				<text class="month-title">2023年 11月</text>
				<view class="nav-icons">
					<text class="nav-arrow">&lt;</text>
					<text class="nav-arrow">&gt;</text>
				</view>
			</view>
			<view class="calendar-grid">
				<view class="week-days">
					<text v-for="day in weekDays" :key="day">{{ day }}</text>
				</view>
				<view class="days-grid">
					<view class="day-cell empty" v-for="n in 3" :key="'e'+n"></view>
					<view class="day-cell" v-for="n in 30" :key="n" :class="{ today: n === 15 }">
						<text>{{ n }}</text>
						<view class="event-dot" v-if="[5, 15, 22].includes(n)"></view>
					</view>
				</view>
			</view>
		</view>

		<!-- Upcoming Reminders -->
		<view class="section-header">
			<text class="section-title">即将到来</text>
			<view class="add-btn">+ 添加提醒</view>
		</view>

		<view class="reminder-list">
			<view class="reminder-item card">
				<view class="date-box">
					<text class="date-month">11月</text>
					<text class="date-day">15</text>
				</view>
				<view class="reminder-content">
					<text class="reminder-title">狂犬疫苗接种</text>
					<text class="reminder-pet">Momo · 10:00 AM</text>
				</view>
				<view class="reminder-tag vaccine">疫苗</view>
			</view>

			<view class="reminder-item card">
				<view class="date-box">
					<text class="date-month">11月</text>
					<text class="date-day">22</text>
				</view>
				<view class="reminder-content">
					<text class="reminder-title">体内外驱虫</text>
					<text class="reminder-pet">Momo · 全天</text>
				</view>
				<view class="reminder-tag deworm">驱虫</view>
			</view>

			<view class="reminder-item card">
				<view class="date-box">
					<text class="date-month">12月</text>
					<text class="date-day">05</text>
				</view>
				<view class="reminder-content">
					<text class="reminder-title">年度体检</text>
					<text class="reminder-pet">Momo · 09:30 AM</text>
				</view>
				<view class="reminder-tag checkup">体检</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				weekDays: ['日', '一', '二', '三', '四', '五', '六']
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

	.calendar-card {
		padding: 30rpx;
	}

	.calendar-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 30rpx;
	}

	.month-title {
		font-size: 34rpx;
		font-weight: bold;
		color: #333;
	}

	.nav-icons {
		color: #999;
		font-size: 30rpx;
	}

	.nav-arrow {
		margin-left: 30rpx;
		padding: 10rpx;
	}

	.week-days {
		display: grid;
		grid-template-columns: repeat(7, 1fr);
		text-align: center;
		color: #999;
		font-size: 24rpx;
		margin-bottom: 20rpx;
	}

	.days-grid {
		display: grid;
		grid-template-columns: repeat(7, 1fr);
		gap: 10rpx;
	}

	.day-cell {
		height: 70rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		border-radius: 12rpx;
		font-size: 28rpx;
		color: #333;
		position: relative;
	}

	.day-cell.today {
		background-color: var(--primary-color);
		color: #fff;
		box-shadow: 0 4rpx 10rpx rgba(142, 197, 252, 0.4);
	}

	.event-dot {
		width: 8rpx;
		height: 8rpx;
		background-color: var(--accent-color);
		border-radius: 50%;
		position: absolute;
		bottom: 10rpx;
	}

	.day-cell.today .event-dot {
		background-color: #fff;
	}

	.section-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin: 40rpx 10rpx 20rpx;
	}

	.section-title {
		font-size: 32rpx;
		font-weight: bold;
		color: #333;
	}

	.add-btn {
		color: var(--primary-color);
		font-size: 28rpx;
		font-weight: 500;
	}

	.reminder-item {
		display: flex;
		align-items: center;
		padding: 24rpx 30rpx;
		margin-bottom: 20rpx;
	}

	.date-box {
		display: flex;
		flex-direction: column;
		align-items: center;
		background-color: #f8f8f8;
		padding: 10rpx 20rpx;
		border-radius: 16rpx;
		margin-right: 24rpx;
		min-width: 80rpx;
	}

	.date-month {
		font-size: 20rpx;
		color: #999;
	}

	.date-day {
		font-size: 36rpx;
		font-weight: bold;
		color: #333;
	}

	.reminder-content {
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	.reminder-title {
		font-size: 30rpx;
		font-weight: 500;
		color: #333;
	}

	.reminder-pet {
		font-size: 24rpx;
		color: #999;
		margin-top: 6rpx;
	}

	.reminder-tag {
		font-size: 22rpx;
		padding: 6rpx 16rpx;
		border-radius: 20rpx;
	}

	.vaccine { background-color: #e3f2fd; color: #2196f3; }
	.deworm { background-color: #f3e5f5; color: #9c27b0; }
	.checkup { background-color: #e8f5e9; color: #4caf50; }
</style>
