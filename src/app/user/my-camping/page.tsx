"use client";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetMyCampingListQuery } from "@/store/api/campingApi";
import { formatDate, formatNumber } from "@/utils/formatUtil";
import Link from "next/link";

const MyCampingPage = () => {
  const { data } = useGetMyCampingListQuery();
  const camping = data || [];

  return (
    <div>
      <h1 className="mb-3 font-bold">Total Reservations: {camping.length}</h1>
      <Table>
        <TableCaption>A list of your recent invoices.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-20 text-center">No.</TableHead>
            <TableHead className="w-70">Title</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Create at</TableHead>
            <TableHead>Update at</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {camping.map((item, index) => {
            return (
              <TableRow key={item.code}>
                <TableCell className="text-center">{index + 1}</TableCell>
                <TableCell>{item.title}</TableCell>
                <TableCell>{formatNumber(item.price)}</TableCell>
                <TableCell>{formatDate(item.createAt) || "-"}</TableCell>
                <TableCell className="pl-5">
                  {item.updateAt ? formatDate(item.updateAt) : "-"}
                </TableCell>
                <TableCell>
                  <Link href={`/user/my-camping/${item.code}`}>
                    <Button className="cursor-pointer">view</Button>
                  </Link>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};
export default MyCampingPage;
