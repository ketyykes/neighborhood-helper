"use client";

import confetti from "canvas-confetti";
import { useFormDialog } from "@/contexts/FormDialogContext";
import { Button } from "@/components/ui/button";

type ConfettiEffect = "basic" | "fireworks" | "sideCannons";

interface FormDialogTriggerProps {
	triggerText: string;
	variant?:
		| "default"
		| "destructive"
		| "outline"
		| "secondary"
		| "ghost"
		| "link";
	size?: "default" | "sm" | "lg" | "icon" | "icon-sm" | "icon-lg";
	className?: string;
	confettiEffect?: ConfettiEffect;
}

// Confetti 效果配置
const confettiConfigs = {
	basic: {
		particleCount: 100,
		spread: 70,
		origin: { y: 0.6 },
	},
	fireworks: async () => {
		const count = 200;
		const defaults = {
			origin: { y: 0.7 },
		};

		function fire(particleRatio: number, opts: confetti.Options) {
			confetti({
				...defaults,
				...opts,
				particleCount: Math.floor(count * particleRatio),
			});
		}

		fire(0.25, {
			spread: 26,
			startVelocity: 55,
		});
		fire(0.2, {
			spread: 60,
		});
		fire(0.35, {
			spread: 100,
			decay: 0.91,
			scalar: 0.8,
		});
		fire(0.1, {
			spread: 120,
			startVelocity: 25,
			decay: 0.92,
			scalar: 1.2,
		});
		fire(0.1, {
			spread: 120,
			startVelocity: 45,
		});
	},
	sideCannons: async () => {
		const end = Date.now() + 400;

		const colors = ["#FAB538", "#E5A429", "#ffffff"];

		(function frame() {
			confetti({
				particleCount: 3,
				angle: 60,
				spread: 55,
				origin: { x: 0 },
				colors: colors,
			});
			confetti({
				particleCount: 3,
				angle: 120,
				spread: 55,
				origin: { x: 1 },
				colors: colors,
			});

			if (Date.now() < end) {
				requestAnimationFrame(frame);
			}
		})();
	},
};

export function FormDialogTrigger({
	triggerText,
	variant = "default",
	size = "lg",
	className,
	confettiEffect,
}: FormDialogTriggerProps) {
	const { openDialog } = useFormDialog();

	const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
		// 移除按鈕焦點，避免 aria-hidden 警告
		const button = e.currentTarget;
		if (button) {
			button.blur();
		}

		// ✅ 立即開啟 Dialog（不等待 confetti）
		openDialog();

		// ✅ confetti 並行執行，不阻塞 Dialog 開啟
		if (confettiEffect) {
			const config = confettiConfigs[confettiEffect];
			if (typeof config === "function") {
				config();
			} else {
				confetti(config);
			}
		}
	};

	return (
		<Button
			variant={variant}
			size={size}
			className={className}
			onClick={handleClick}
		>
			{triggerText}
		</Button>
	);
}
