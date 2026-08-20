import { QRCodeSVG } from "qrcode.react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, Clock, MapPin, Ticket, Users } from "lucide-react";
import { format } from "date-fns";

interface ETicketProps {
  booking: {
    id: string;
    movie_title: string;
    theater_name: string;
    theater_location: string | null;
    show_date: string;
    show_time: string;
    seats: string[];
    total_amount: number;
    booking_status: string | null;
  };
}

export const ETicket = ({ booking }: ETicketProps) => {
  const qrData = JSON.stringify({
    bookingId: booking.id,
    movie: booking.movie_title,
    theater: booking.theater_name,
    date: booking.show_date,
    time: booking.show_time,
    seats: booking.seats,
  });

  return (
    <Card className="overflow-hidden bg-gradient-to-br from-card via-card to-muted/30 border-2 border-dashed border-primary/30">
      {/* Ticket Header */}
      <div className="bg-gradient-accent p-4 text-primary-foreground">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Ticket className="h-6 w-6" />
            <span className="font-bold text-lg">Movie Time</span>
          </div>
          <Badge variant="secondary" className="bg-white/20 text-white border-0">
            E-TICKET
          </Badge>
        </div>
      </div>

      <div className="p-6">
        <div className="grid md:grid-cols-[1fr_auto] gap-6">
          {/* Ticket Details */}
          <div className="space-y-4">
            <div>
              <h3 className="text-2xl font-bold">{booking.movie_title}</h3>
              <div className={`text-xs mt-2 px-2 py-1 rounded-full inline-block ${
                booking.booking_status === "confirmed" 
                  ? "bg-green-500/20 text-green-400"
                  : "bg-yellow-500/20 text-yellow-400"
              }`}>
                {booking.booking_status?.toUpperCase() || "CONFIRMED"}
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Theater</p>
                  <p className="font-medium">{booking.theater_name}</p>
                  {booking.theater_location && (
                    <p className="text-xs text-muted-foreground">{booking.theater_location}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Calendar className="h-4 w-4 text-primary mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-medium">
                    {format(new Date(booking.show_date), "EEE, dd MMM yyyy")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-primary mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Show Time</p>
                  <p className="font-medium">{booking.show_time}</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Users className="h-4 w-4 text-primary mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Seats</p>
                  <p className="font-medium">{booking.seats.join(", ")}</p>
                </div>
              </div>
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Amount</p>
                <p className="text-2xl font-bold text-primary">₹{booking.total_amount}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Booking ID</p>
                <p className="font-mono text-sm">{booking.id.slice(0, 8).toUpperCase()}</p>
              </div>
            </div>
          </div>

          {/* QR Code */}
          <div className="flex flex-col items-center justify-center p-4 bg-white rounded-lg">
            <QRCodeSVG
              value={qrData}
              size={140}
              level="H"
              includeMargin
              className="rounded"
            />
            <p className="text-xs text-gray-600 mt-2 text-center">
              Scan at entry
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-dashed border-border">
          <p className="text-xs text-muted-foreground text-center">
            Please arrive 15 minutes before showtime. Present this QR code at the theater entrance.
          </p>
        </div>
      </div>
    </Card>
  );
};
