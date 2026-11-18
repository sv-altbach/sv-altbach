import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@sv-altbach/ui/components/accordion";
import { Button } from "@sv-altbach/ui/components/button";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@sv-altbach/ui/components/table";

// const mastersUrl = import.meta.env.VITE_MASTERS_URL ?? "http://localhost:3001";

const tournaments: Tournament[] = [
	{
		id: "kjem-2026",
		title: "Kreis-Jugend-Einzel-Meisterschaften EG 2026/27",
		subtitle: "",
		details: [
			{ label: "Wann?", value: "Samstag, 28. November 2026" },
			{
				label: "Wo?",
				value: (
					<address className="not-italic">
						Vereinszimmer der Sporthalle
						<br />
						Esslinger Straße 90
						<br />
						73776 Altbach
					</address>
				),
			},
			{
				label: "Preise",
				value: "Siehe Ausschreibung",
			},
			{
				label: "Startgeld",
				value: "Entfällt aufgrund der Jugendförderung des Kreises!",
			},
			{
				label: "Weitere Infos",
				value: (
					<Button
						render={
							<a
								href="/root/docs/Ausschreibung_NF_EG_Jugend_KJEM.pdf"
								target="_blank"
								rel="noopener noreferrer"
							>
								Ausschreibung
							</a>
						}
						nativeButton={false}
					/>
				),
			},
		],
	},
	{
		id: "winter-blitz",
		title: "2. Plochinger Winter Blitz (SVA Masters)",
		subtitle: "",
		details: [
			{ label: "Wann?", value: "Samstag, 19. Dezember 2026" },
			{
				label: "Wo?",
				value: (
					<address className="not-italic">
						Vereinszimmer der Sporthalle
						<br />
						Esslinger Straße 90
						<br />
						73776 Altbach
					</address>
				),
			},
			{
				label: "Preise",
				value: "Siehe Ausschreibung",
			},
			{
				label: "Startgeld",
				value: (
					<span>
						Erwachsene: 25 € <br />
						Jugendliche: 20 € <br />
						GM / IM: startgeldfrei
					</span>
				),
			},
			{
				label: "Weitere Infos",
				value: (
					<Button
						render={
							<a
								href="/root/docs/Ausschreibung_Plochinger_Winter_Blitz.pdf"
								target="_blank"
								rel="noopener noreferrer"
							>
								Ausschreibung
							</a>
						}
						nativeButton={false}
					/>
				),
			},
		],
	},
];

export function TournamentsSection() {
	if (tournaments.length === 0) {
		return (
			<p className="text-md text-center leading-relaxed text-balance text-muted-foreground">
				Es gibt aktuell keine anstehenden Turniere.
			</p>
		);
	}

	return (
		<div className="mx-auto max-w-4xl">
			<Accordion defaultValue={["masters"]}>
				{tournaments.map((tournament) => (
					<AccordionItem key={tournament.id} value={tournament.id}>
						<AccordionTrigger>{tournament.title}</AccordionTrigger>
						<AccordionContent>
							<div className="overflow-x-auto">
								<Table>
									<TableHeader>
										<TableRow>
											<TableHead>#</TableHead>
											<TableHead>
												{tournament.subtitle || tournament.title}
											</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										{tournament.details.map((detail) => (
											<TableRow key={detail.label}>
												<TableHead className="w-32">
													{detail.label}
												</TableHead>
												<TableCell>{detail.value}</TableCell>
											</TableRow>
										))}
									</TableBody>
								</Table>
							</div>
						</AccordionContent>
					</AccordionItem>
				))}
			</Accordion>
		</div>
	);
}

interface Tournament {
	id: string;
	title: string;
	subtitle: string;
	details: {
		label: string;
		value: string | import("react").ReactElement;
	}[];
}
