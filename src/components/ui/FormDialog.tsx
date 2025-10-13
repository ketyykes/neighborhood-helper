"use client";

import { useState, useEffect, useRef } from "react";
import { useFormDialog } from "@/contexts/FormDialogContext";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { FORM_URL } from "@/lib/constants";
import { AlertCircle, RefreshCw, WifiOff } from "lucide-react";

type LoadingState = "loading" | "loaded" | "error";

export function FormDialogContent() {
	const { open, setOpen } = useFormDialog();
	const [loadingState, setLoadingState] = useState<LoadingState>("loading");
	const [hasMinTimeElapsed, setHasMinTimeElapsed] = useState(false);
	const [shouldShow, setShouldShow] = useState(false);
	const [errorMessage, setErrorMessage] = useState("");
	const [isOnline, setIsOnline] = useState(true);
	const iframeRef = useRef<HTMLIFrameElement>(null);
	const loadAttempts = useRef(0);
	const timeoutRef = useRef<NodeJS.Timeout | null>(null);
	const minTimeRef = useRef<NodeJS.Timeout | null>(null);

	// 監聽網路狀態
	useEffect(() => {
		const handleOnline = () => setIsOnline(true);
		const handleOffline = () => setIsOnline(false);

		window.addEventListener("online", handleOnline);
		window.addEventListener("offline", handleOffline);

		return () => {
			window.removeEventListener("online", handleOnline);
			window.removeEventListener("offline", handleOffline);
		};
	}, []);

	// Dialog 開啟時重置所有狀態
	useEffect(() => {
		if (open) {
			// 重置狀態
			setLoadingState("loading");
			setHasMinTimeElapsed(false);
			setShouldShow(false);
			setErrorMessage("");

			// 檢查網路狀態
			if (!navigator.onLine) {
				setLoadingState("error");
				setErrorMessage("網路連線中斷");
				setIsOnline(false);
				return;
			}

			// 最小顯示時間計時器（500ms）
			minTimeRef.current = setTimeout(() => {
				setHasMinTimeElapsed(true);
			}, 500);

			// 超時保護計時器（10 秒）
			timeoutRef.current = setTimeout(() => {
				setLoadingState("error");
				setErrorMessage("載入超時，請重試");
			}, 10000);

			return () => {
				if (timeoutRef.current) clearTimeout(timeoutRef.current);
				if (minTimeRef.current) clearTimeout(minTimeRef.current);
			};
		}
	}, [open]);

	// 處理載入完成和最小時間的邏輯
	useEffect(() => {
		if (loadingState === "loaded" && hasMinTimeElapsed) {
			setShouldShow(true);
		} else if (loadingState === "error") {
			setShouldShow(false);
		}
	}, [loadingState, hasMinTimeElapsed]);

	// iframe 載入完成處理
	const handleIframeLoad = () => {
		if (timeoutRef.current) clearTimeout(timeoutRef.current);
		setLoadingState("loaded");
	};

	// 重試功能
	const handleRetry = () => {
		loadAttempts.current += 1;

		if (loadAttempts.current > 3) {
			setErrorMessage("重試次數過多，請稍後再試或檢查網路連線");
			return;
		}

		// 重置狀態並重新載入
		setLoadingState("loading");
		setHasMinTimeElapsed(false);
		setShouldShow(false);
		setErrorMessage("");

		// 檢查網路
		if (!navigator.onLine) {
			setLoadingState("error");
			setErrorMessage("網路連線中斷");
			setIsOnline(false);
			return;
		}

		// 重新設定計時器
		minTimeRef.current = setTimeout(() => {
			setHasMinTimeElapsed(true);
		}, 500);

		timeoutRef.current = setTimeout(() => {
			if (loadingState === "loading") {
				setLoadingState("error");
				setErrorMessage("載入超時，請重試");
			}
		}, 10000);

		// 重新載入 iframe
		if (iframeRef.current) {
			iframeRef.current.src = FORM_URL;
		}
	};

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent
				className="w-[95vw] sm:max-w-4xl p-1 md:p-6"
				onOpenAutoFocus={(e) => {
					// 防止自動聚焦到 iframe，避免 aria-hidden 警告
					e.preventDefault();
				}}
			>
				<DialogHeader className="px-6 pt-6 pb-4 gap-1.5">
					<DialogTitle className="text-xl sm:text-2xl">
						填寫分享表單
					</DialogTitle>
					<DialogDescription className="text-sm sm:text-base">
						請填寫以下表單以累積您的 GP 點數，感謝您的熱情分享！
					</DialogDescription>
				</DialogHeader>

				{/* iframe 容器 - 相對定位 */}
				<div className="relative flex-1 px-1 pb-1 md:px-6 md:pb-6 overflow-hidden h-[80dvh] sm:h-[70dvh] md:h-[75dvh]">
					{/* 載入中骨架屏 */}
					{loadingState === "loading" && (
						<div className="absolute inset-0 space-y-4 p-4 bg-background">
							{/* 模擬表單標題 */}
							<Skeleton className="h-8 w-3/4" />
							{/* 模擬描述文字 */}
							<Skeleton className="h-4 w-full" />
							<Skeleton className="h-4 w-5/6" />
							{/* 模擬輸入欄位 */}
							<Skeleton className="h-12 w-full" />
							<Skeleton className="h-12 w-5/6" />
							{/* 模擬文字區域 */}
							<Skeleton className="h-32 w-full" />
							{/* 模擬更多欄位 */}
							<Skeleton className="h-12 w-4/5" />
							<Skeleton className="h-12 w-full" />
							{/* 模擬按鈕 */}
							<div className="flex gap-2 pt-4">
								<Skeleton className="h-12 w-32" />
								<Skeleton className="h-12 w-24" />
							</div>
							{/* 載入提示文字 */}
							<div className="absolute inset-0 flex items-center justify-center pointer-events-none">
								<p className="text-sm text-muted-foreground">載入表單中...</p>
							</div>
						</div>
					)}

					{/* 錯誤狀態顯示 */}
					{loadingState === "error" && (
						<div className="absolute inset-0 flex items-center justify-center p-8 bg-background">
							<div className="flex flex-col items-center gap-4 max-w-md text-center">
								{/* 錯誤圖示 */}
								{isOnline ? (
									<AlertCircle className="w-16 h-16 text-destructive" />
								) : (
									<WifiOff className="w-16 h-16 text-destructive" />
								)}

								{/* 錯誤訊息 */}
								<div className="space-y-2">
									<h3 className="text-lg font-semibold">
										{isOnline ? "載入失敗" : "網路連線中斷"}
									</h3>
									<p className="text-sm text-muted-foreground">
										{errorMessage || "無法載入表單，請檢查網路連線或稍後再試"}
									</p>
								</div>

								{/* 重試按鈕 */}
								<Button
									onClick={handleRetry}
									variant="default"
									className="gap-2"
									disabled={loadAttempts.current > 3}
								>
									<RefreshCw className="w-4 h-4" />
									{loadAttempts.current > 3 ? "重試次數已達上限" : "重試"}
								</Button>

								{/* 額外提示 */}
								{loadAttempts.current > 0 && (
									<p className="text-xs text-muted-foreground">
										重試次數：{loadAttempts.current} / 3
									</p>
								)}
							</div>
						</div>
					)}

					{/* iframe - 淡入淡出過渡 */}
					<iframe
						ref={iframeRef}
						src={FORM_URL}
						className="w-full h-full border-0 rounded-md"
						title="雞婆鄰里互助會分享表單"
						onLoad={handleIframeLoad}
						style={{
							opacity: shouldShow ? 1 : 0,
							transition: "opacity 300ms ease-in-out",
						}}
					/>
				</div>
			</DialogContent>
		</Dialog>
	);
}
