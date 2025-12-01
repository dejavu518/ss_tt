<template>
	<view class="container">
		<!-- Image Upload Section -->
		<view class="upload-area card" @click="chooseImage">
			<view v-if="!imagePath" class="placeholder">
				<view class="camera-icon">📷</view>
				<text class="upload-text">添加照片</text>
			</view>
			<image v-else :src="imagePath" class="preview-image" mode="aspectFill"></image>
		</view>

		<!-- Text Input Section -->
		<view class="input-area card">
			<textarea 
				class="diary-input" 
				placeholder="今天发生了什么有趣的事？记录下来吧..." 
				placeholder-style="color:#999;"
				maxlength="500"
			/>
		</view>

		<!-- Tags Section -->
		<view class="tags-section">
			<view class="tag-btn">
				<text># 添加标签</text>
			</view>
			<view class="tag-item"># 遛狗</view>
			<view class="tag-item"># 可爱</view>
		</view>

		<!-- Action Buttons -->
		<view class="footer-actions">
			<button class="btn-save" hover-class="btn-hover">保存日记</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				imagePath: ''
			}
		},
		methods: {
			chooseImage() {
				uni.chooseImage({
					count: 1,
					success: (res) => {
						this.imagePath = res.tempFilePaths[0];
					}
				});
			}
		}
	}
</script>

<style lang="scss">
	.container {
		padding: 30rpx;
	}

	.upload-area {
		height: 400rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: #fff;
		border: 2rpx dashed #dcdcdc;
		overflow: hidden;
		position: relative;
	}

	.placeholder {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.camera-icon {
		font-size: 80rpx;
		color: #ccc;
		margin-bottom: 20rpx;
	}

	.upload-text {
		color: #999;
		font-size: 28rpx;
	}

	.preview-image {
		width: 100%;
		height: 100%;
	}

	.input-area {
		padding: 30rpx;
		min-height: 300rpx;
	}

	.diary-input {
		width: 100%;
		height: 240rpx;
		font-size: 30rpx;
		line-height: 1.6;
		color: #333;
	}

	.tags-section {
		display: flex;
		flex-wrap: wrap;
		margin: 30rpx 10rpx;
	}

	.tag-btn {
		background-color: #f0f0f0;
		color: #666;
		padding: 12rpx 30rpx;
		border-radius: 40rpx;
		margin-right: 20rpx;
		margin-bottom: 20rpx;
		font-size: 26rpx;
		border: 1px dashed #ccc;
	}

	.tag-item {
		background-color: #e3f2fd;
		color: #2196f3;
		padding: 12rpx 30rpx;
		border-radius: 40rpx;
		margin-right: 20rpx;
		margin-bottom: 20rpx;
		font-size: 26rpx;
	}

	.footer-actions {
		margin-top: 60rpx;
	}

	.btn-save {
		background: linear-gradient(to right, #8ec5fc, #e0c3fc);
		color: #fff;
		border-radius: 50rpx;
		font-size: 34rpx;
		font-weight: bold;
		box-shadow: 0 8rpx 20rpx rgba(142, 197, 252, 0.4);
	}

	.btn-hover {
		opacity: 0.9;
		transform: scale(0.98);
	}
</style>
