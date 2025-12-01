<template>
	<view class="container">
		<!-- Search Bar -->
		<view class="search-bar-container">
			<view class="search-bar">
				<text class="search-icon">🔍</text>
				<input class="search-input" type="text" placeholder="搜索医院或地址" placeholder-style="color:#999;" />
			</view>
		</view>

		<!-- Map Area -->
		<view class="map-container">
			<map 
				class="map" 
				:latitude="latitude" 
				:longitude="longitude" 
				:markers="markers"
				scale="14"
			></map>
			<view class="location-btn">
				<text>📍</text>
			</view>
		</view>

		<!-- Hospital List -->
		<view class="hospital-list">
			<view class="list-header">
				<text class="list-title">附近推荐</text>
				<text class="filter-btn">筛选 ▾</text>
			</view>

			<view class="hospital-item card">
				<image class="hospital-img" src="/static/hospital-1.png" mode="aspectFill" style="background:#eee;"></image>
				<view class="hospital-info">
					<view class="hospital-name-row">
						<text class="hospital-name">爱心宠物医院</text>
						<text class="hospital-distance">1.2km</text>
					</view>
					<view class="rating-row">
						<text class="rating-stars">⭐⭐⭐⭐⭐</text>
						<text class="rating-score">4.9</text>
					</view>
					<view class="status-row">
						<text class="status-tag open">营业中</text>
						<text class="address-text">朝阳区建国路88号</text>
					</view>
				</view>
			</view>

			<view class="hospital-item card">
				<image class="hospital-img" src="/static/hospital-2.png" mode="aspectFill" style="background:#eee;"></image>
				<view class="hospital-info">
					<view class="hospital-name-row">
						<text class="hospital-name">瑞鹏宠物医疗中心</text>
						<text class="hospital-distance">2.5km</text>
					</view>
					<view class="rating-row">
						<text class="rating-stars">⭐⭐⭐⭐</text>
						<text class="rating-score">4.5</text>
					</view>
					<view class="status-row">
						<text class="status-tag open">营业中</text>
						<text class="address-text">海淀区中关村大街1号</text>
					</view>
				</view>
			</view>

			<view class="hospital-item card">
				<image class="hospital-img" src="/static/hospital-3.png" mode="aspectFill" style="background:#eee;"></image>
				<view class="hospital-info">
					<view class="hospital-name-row">
						<text class="hospital-name">萌宠社区诊所</text>
						<text class="hospital-distance">0.8km</text>
					</view>
					<view class="rating-row">
						<text class="rating-stars">⭐⭐⭐⭐</text>
						<text class="rating-score">4.2</text>
					</view>
					<view class="status-row">
						<text class="status-tag closed">休息中</text>
						<text class="address-text">丰台区南三环西路</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				latitude: 39.909,
				longitude: 116.397,
				markers: [
					{
						id: 1,
						latitude: 39.909,
						longitude: 116.397,
						title: '爱心宠物医院',
						iconPath: '/static/marker.png', // Assuming a default marker or need to add one
						width: 30,
						height: 30
					},
					{
						id: 2,
						latitude: 39.915,
						longitude: 116.404,
						title: '瑞鹏宠物医疗中心',
						width: 30,
						height: 30
					}
				]
			}
		},
		methods: {
			
		}
	}
</script>

<style lang="scss">
	.container {
		display: flex;
		flex-direction: column;
		height: 100vh;
		overflow: hidden;
	}

	.search-bar-container {
		padding: 20rpx 30rpx;
		background-color: #fff;
		z-index: 10;
	}

	.search-bar {
		background-color: #f5f5f5;
		border-radius: 40rpx;
		padding: 16rpx 30rpx;
		display: flex;
		align-items: center;
	}

	.search-icon {
		margin-right: 20rpx;
		font-size: 32rpx;
	}

	.search-input {
		flex: 1;
		font-size: 28rpx;
	}

	.map-container {
		flex: 1;
		position: relative;
		min-height: 400rpx;
	}

	.map {
		width: 100%;
		height: 100%;
	}

	.location-btn {
		position: absolute;
		bottom: 40rpx;
		right: 40rpx;
		background-color: #fff;
		width: 80rpx;
		height: 80rpx;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.2);
		font-size: 40rpx;
	}

	.hospital-list {
		background-color: #fff;
		padding: 30rpx;
		border-radius: 30rpx 30rpx 0 0;
		box-shadow: 0 -4rpx 20rpx rgba(0,0,0,0.05);
		max-height: 50vh;
		overflow-y: auto;
	}

	.list-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20rpx;
	}

	.list-title {
		font-size: 32rpx;
		font-weight: bold;
		color: #333;
	}

	.filter-btn {
		font-size: 26rpx;
		color: #666;
	}

	.hospital-item {
		display: flex;
		padding: 24rpx;
		margin: 0 0 24rpx 0;
		box-shadow: 0 2rpx 10rpx rgba(0,0,0,0.05);
	}

	.hospital-img {
		width: 140rpx;
		height: 140rpx;
		border-radius: 16rpx;
		margin-right: 24rpx;
	}

	.hospital-info {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.hospital-name-row {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
	}

	.hospital-name {
		font-size: 30rpx;
		font-weight: bold;
		color: #333;
		flex: 1;
		margin-right: 10rpx;
	}

	.hospital-distance {
		font-size: 24rpx;
		color: #999;
	}

	.rating-row {
		display: flex;
		align-items: center;
		font-size: 24rpx;
	}

	.rating-stars {
		color: #ffc107;
		margin-right: 10rpx;
	}

	.rating-score {
		color: #ffc107;
		font-weight: bold;
	}

	.status-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.status-tag {
		font-size: 22rpx;
		padding: 4rpx 12rpx;
		border-radius: 8rpx;
	}

	.status-tag.open {
		background-color: #e8f5e9;
		color: #4caf50;
	}

	.status-tag.closed {
		background-color: #f5f5f5;
		color: #999;
	}

	.address-text {
		font-size: 22rpx;
		color: #999;
		max-width: 200rpx;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>
