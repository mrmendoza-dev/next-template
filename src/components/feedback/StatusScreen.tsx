import type { ReactNode } from "react";

type StatusScreenProps = {
	title: string;
	description: string;
	/** Buttons or links the visitor can act on. */
	children?: ReactNode;
	/** Use "alert" for errors so screen readers announce them. */
	role?: "alert";
};

/** Centered message used by the error and not-found screens. */
export const StatusScreen = ({
	title,
	description,
	children,
	role,
}: StatusScreenProps) => (
	<div
		className="flex min-h-[70dvh] w-full flex-1 flex-col items-center justify-center px-4 py-12"
		role={role}
	>
		<div className="w-full max-w-md rounded-xl border bg-card p-8 text-center text-card-foreground shadow-sm">
			<h1 className="text-lg font-semibold tracking-tight">{title}</h1>
			<p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
				{description}
			</p>
			{children ? (
				<div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
					{children}
				</div>
			) : null}
		</div>
	</div>
);
