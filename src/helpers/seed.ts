import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seedBankOperationLink(data: { name: string; url: string; imageUrl: string }) {
  const existing = await prisma.bankOperationLink.findFirst({
    where: {
      name: data.name,
      url: data.url,
      imageUrl: data.imageUrl,
    },
  });
  if (!existing) {
    await prisma.bankOperationLink.create({
      data,
    });
    console.log(`Created: ${data.name}`);
  } else {
    console.log(`Already exists: ${data.name}`);
  }
}

async function main() {
  const links = [
    {
      name: 'Альфа Банк',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010744854715204111153039335802BY5913UNP_1015419476007Belarus6304E1C8',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/alfaBank.png',
    },
    {
      name: 'БелВЕБ',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010742958115204111153039335802BY5913UNP_1000100786007Belarus6304BEED',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/BelVEB.png',
    },
    {
      name: 'Беларусбанк',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010746722715204111153039335802BY5913UNP_1003259126007Belarus6304E355',
      imageUrl:
        'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/Belarusbank_logo_(be).svg.png',
    },
    {
      name: 'Белинвестбанк',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010744641815204111153039335802BY5913UNP_8070000286007Belarus630406CD',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/belinvestbank.png',
    },
    {
      name: 'Приорбанк',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010743430315204111153039335802BY5913UNP_1002201906007Belarus63047568',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/Priorbank.png',
    },
    {
      name: 'Оплати',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010744641815204111153039335802BY5913UNP_8070000286007Belarus630406CD',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/oplati.png',
    },
    {
      name: 'Паритетбанк',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010751736015204111153039335802BY5913UNP_1002338096007Belarus6304B71A',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/paritet.png',
    },
    {
      name: 'БНБ',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010744686015204111153039335802BY5913UNP_1005134856007Belarus63047D50',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/bnb.png',
    },
    {
      name: 'БСБ',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010744512515204111153039335802BY5913UNP_8070000696007Belarus630447E3',
      imageUrl:
        'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/%D0%91%D0%A1%D0%91%D0%91%D0%B0%D0%BD%D0%BA.png',
    },
    {
      name: 'ВТБ',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010747473915204111153039335802BY5913UNP_1011656256007Belarus6304FC24',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/VTB.png',
    },
    {
      name: 'Дабрабыт',
      url: 'https://pay.raschet.by/#00020132240010by.raschet01064267315204111153039335802BY5913UNP_8070000026007Belarus6304BC7A',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/Dabrabyt.png',
    },
    {
      name: 'Банк Решение',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010749265715204111153039335802BY5913UNP_1007891146007Belarus630445C7',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/Reshenie.png',
    },
    {
      name: 'РРБ',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010744729115204111153039335802BY5913UNP_1003611876007Belarus6304C68C',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/rrb-bank.png',
    },
    {
      name: 'Белагропромбанк',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010744714915204111153039335802BY5913UNP_1006935516007Belarus630437E2',
      imageUrl:
        'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/63-Logo_Greencentr_belagroprombank.png',
    },
    {
      name: 'Белгазпромбанк',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010744392215204111153039335802BY5913UNP_1004290796007Belarus63045D0F',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/belGaz.png',
    },
    {
      name: 'МТБанк',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010746697515204111153039335802BY5913UNP_1003949066007Belarus630454F2',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/mtbank.png',
    },
    {
      name: 'Нео Банк Азия',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010744692015204111153039335802BY5913UNP_8070000716007Belarus63040020',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/NeoBank.png',
    },
    {
      name: 'Сбербанк',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010744449315204111153039335802BY5913UNP_1002196736007Belarus6304AAEC',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/Sberbank.png',
    },
    {
      name: 'Статусбанк',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010744352615204111153039335802BY5913UNP_8070000436007Belarus6304B6A3',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/statusbank.png',
    },
    {
      name: 'Технобанк',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010744743915204111153039335802BY5913UNP_1007065626007Belarus6304FB4E',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/tekhnobank.png',
    },
    {
      name: 'Цептербанк',
      url: 'https://pay.raschet.by/#00020132250010by.raschet010744703515204111153039335802BY5913UNP_8070002146007Belarus63043175',
      imageUrl: 'https://pub-aed19540df414f6e9ce848341cd82d94.r2.dev/bankImages/zepter.png',
    },
  ];
  for (const link of links) {
    await seedBankOperationLink(link);
  }
  await prisma.$disconnect();
}

main();
