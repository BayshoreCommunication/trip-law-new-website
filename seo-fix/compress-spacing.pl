#!/usr/bin/perl
use strict;
use warnings;

# Phase A: replace tokens with unique placeholders (boundary-safe).
# Lookbehind rejects ':' (breakpoint prefixes) and word chars; lookahead rejects
# trailing word chars/dots (e.g. py-160).
my %rules_a = (
  'py-16'      => 'ZPY16Z',
  'py-12'      => 'ZPY12Z',
  'lg:py-24'   => 'ZLGPY24Z',
  'lg:py-28'   => 'ZLGPY28Z',
  'lg:py-20'   => 'ZLGPY20Z',
  'mt-12'      => 'ZMT12Z',
  'mt-10'      => 'ZMT10Z',
  'mt-8'       => 'ZMT8Z',
  'mt-6'       => 'ZMT6Z',
  'mt-5'       => 'ZMT5Z',
  'mt-20'      => 'ZMT20Z',
  'lg:mt-16'   => 'ZLGMT16Z',
  'lg:mt-20'   => 'ZLGMT20Z',
  'mb-12'      => 'ZMB12Z',
  'mb-10'      => 'ZMB10Z',
  'mb-8'       => 'ZMB8Z',
  'mb-14'      => 'ZMB14Z',
  'mb-16'      => 'ZMB16Z',
  'mb-20'      => 'ZMB20Z',
  'lg:mb-16'   => 'ZLGMB16Z',
  'lg:mb-20'   => 'ZLGMB20Z',
  'lg:mb-28'   => 'ZLGMB28Z',
  'sm:mb-12'   => 'ZSMMB12Z',
  'sm:mb-16'   => 'ZSMMB16Z',
  'sm:mb-20'   => 'ZSMMB20Z',
  'sm:mb-24'   => 'ZSMMB24Z',
  'sm:mt-24'   => 'ZSMMT24Z',
  'space-y-8'  => 'ZSY8Z',
  'space-y-6'  => 'ZSY6Z',
  'gap-8'      => 'ZG8Z',
  'gap-10'     => 'ZG10Z',
  'gap-12'     => 'ZG12Z',
  'gap-14'     => 'ZG14Z',
  'lg:gap-12'  => 'ZLGG12Z',
  'lg:gap-14'  => 'ZLGG14Z',
  'lg:gap-16'  => 'ZLGG16Z',
  'pt-32'      => 'ZPT32Z',
  'md:pt-32'   => 'ZMDPT32Z',
  'md:pt-24'   => 'ZMDPT24Z',
  'md:mt-24'   => 'ZMDMT24Z',
  'md:mt-16'   => 'ZMDMT16Z',
  'md:pb-20'   => 'ZMDPB20Z',
  'xl:gap-24'  => 'ZXLG24Z',
  'xl:gap-20'  => 'ZXLG20Z',
);

# Phase B: placeholders -> final compressed values.
my %rules_b = (
  'ZPY16Z'   => 'py-8',
  'ZPY12Z'   => 'py-8',
  'ZLGPY24Z' => 'lg:py-14',
  'ZLGPY28Z' => 'lg:py-16',
  'ZLGPY20Z' => 'lg:py-12',
  'ZMT12Z'   => 'mt-8',
  'ZMT10Z'   => 'mt-6',
  'ZMT8Z'    => 'mt-6',
  'ZMT6Z'    => 'mt-5',
  'ZMT5Z'    => 'mt-4',
  'ZMT20Z'   => 'mt-12',
  'ZLGMT16Z' => 'lg:mt-10',
  'ZLGMT20Z' => 'lg:mt-12',
  'ZMB12Z'   => 'mb-8',
  'ZMB10Z'   => 'mb-6',
  'ZMB8Z'    => 'mb-6',
  'ZMB14Z'   => 'mb-10',
  'ZMB16Z'   => 'mb-10',
  'ZMB20Z'   => 'mb-12',
  'ZLGMB16Z' => 'lg:mb-10',
  'ZLGMB20Z' => 'lg:mb-12',
  'ZLGMB28Z' => 'lg:mb-16',
  'ZSMMB12Z' => 'sm:mb-8',
  'ZSMMB16Z' => 'sm:mb-10',
  'ZSMMB20Z' => 'sm:mb-12',
  'ZSMMB24Z' => 'sm:mb-14',
  'ZSMMT24Z' => 'sm:mt-14',
  'ZSY8Z'    => 'space-y-6',
  'ZSY6Z'    => 'space-y-4',
  'ZG8Z'     => 'gap-6',
  'ZG10Z'    => 'gap-6',
  'ZG12Z'    => 'gap-8',
  'ZG14Z'    => 'gap-10',
  'ZLGG12Z'  => 'lg:gap-8',
  'ZLGG14Z'  => 'lg:gap-10',
  'ZLGG16Z'  => 'lg:gap-10',
  'ZPT32Z'   => 'pt-16',
  'ZMDPT32Z' => 'md:pt-20',
  'ZMDPT24Z' => 'md:pt-16',
  'ZMDMT24Z' => 'md:mt-14',
  'ZMDMT16Z' => 'md:mt-10',
  'ZMDPB20Z' => 'md:pb-12',
  'ZXLG24Z'  => 'xl:gap-14',
  'ZXLG20Z'  => 'xl:gap-12',
);

local $/; # slurp
for my $file (@ARGV) {
  open my $fh, '<', $file or die "cannot read $file: $!";
  my $content = <$fh>;
  close $fh;
  my $orig = $content;
  for my $tok (sort { length($b) <=> length($a) } keys %rules_a) {
    my $re = qr/(?<![\w:.-])\Q$tok\E(?![\w.-])/;
    $content =~ s/$re/$rules_a{$tok}/g;
  }
  for my $ph (keys %rules_b) {
    $content =~ s/\Q$ph\E/$rules_b{$ph}/g;
  }
  if ($content ne $orig) {
    open my $out, '>', $file or die "cannot write $file: $!";
    print $out $content;
    close $out;
    print "updated $file\n";
  }
}
