"use client";

import { useFormDialog } from "@/contexts/FormDialogContext";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { FORM_URL } from "@/lib/constants";

export function FormDialogContent() {
	const { open, setOpen } = useFormDialog();

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent
				className="w-[95vw] sm:max-w-4xl "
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
				<div className="flex-1 px-6 pb-6 overflow-hidden h-[80dvh] sm:h-[70dvh] md:h-[75dvh]">
					<iframe
						src={FORM_URL}
						className="w-full h-full border-0 rounded-md"
						title="雞婆鄰里互助會分享表單"
					/>
				</div>
			</DialogContent>
		</Dialog>
	);
}
