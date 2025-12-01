<script>
	export default {
		onLaunch: function() {
			console.warn('当前组件仅支持 uni_modules 目录结构 ，请升级 HBuilderX 到 3.1.0 版本以上！')
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	/*每个页面公共css */
	:root {
		--primary-color: #8ec5fc;
		--secondary-color: #fdfbf7;
		--accent-color: #ffcc80;
		--text-color: #333;
		--gray-text: #999;
		--border-radius: 16px;
	}
	
	page {
		background-color: var(--secondary-color);
		font-family: 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
		color: var(--text-color);
		font-size: 28rpx;
	}

	.card {
		background: #fff;
		border-radius: var(--border-radius);
		padding: 30rpx;
		margin: 20rpx;
		box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.05);
	}

	.btn-primary {
		background-color: var(--primary-color);
		color: #fff;
		border-radius: 50rpx;
		padding: 20rpx 0;
		text-align: center;
		font-size: 32rpx;
	}
	@import '@/uni_modules/uni-scss/index.scss';
	/* #ifndef APP-NVUE */
	@import '@/static/customicons.css';
	// 设置整个项目的背景色

	/* #endif */
	.example-info {
		font-size: 14px;
		color: #333;
		padding: 10px;
	}
</style>
