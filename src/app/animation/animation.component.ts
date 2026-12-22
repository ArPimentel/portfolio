import { Component, AfterViewInit } from '@angular/core';
import anime from 'animejs/lib/anime.es';

export interface SvgPath {
  d: string;
  className?: string;
  dataD?: string;
  id?: string;
}

export type OutlineShape =
  | { kind: 'path'; d: string; className: string }
  | { kind: 'line'; x1: string; y1: string; x2: string; y2: string; className: string }
  | { kind: 'polyline'; points: string; className: string };

const p = (d: string, className: string): OutlineShape => ({ kind: 'path', d, className });
const l = (x1: string, y1: string, x2: string, y2: string, className: string): OutlineShape => ({
  kind: 'line',
  x1,
  y1,
  x2,
  y2,
  className,
});
const pl = (points: string, className: string): OutlineShape => ({ kind: 'polyline', points, className });

@Component({
  selector: 'app-animation',
  templateUrl: './animation.component.html',
  styleUrls: ['./animation.component.css'],
})
export class AnimationComponent implements AfterViewInit {
  readonly stripesLeft: SvgPath[] = [
    { className: 'stripe-left', d: 'M8,20 L12,16 L-7,0 L-11,4 L8,20 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 L0,0 Z' },
    { className: 'stripe-left', d: 'M3,32 L7,28 L-12,12 L-16,16 L3,32 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 L0,0 Z' },
    { className: 'stripe-left', d: 'M-2,44 L2,40 L-17,24 L-21,28 L-2,44 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 L0,0 Z' },
    { className: 'stripe-left', d: 'M-7,56 L-3,52 L-22,36 L-26,40 L-7,56 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 L0,0 Z' },
  ];

  readonly stripesRight: SvgPath[] = [
    { className: 'stripe-right', d: 'M-8,20 L-12,16 L7,0 L11,4 L-8,20 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 L0,0 Z' },
    { className: 'stripe-right', d: 'M-3,32 L-7,28 L12,12 L16,16 L-3,32 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 L0,0 Z' },
    { className: 'stripe-right', d: 'M2,44 L-2,40 L17,24 L21,28 L2,44 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 L0,0 Z' },
    { className: 'stripe-right', d: 'M7,56 L3,52 L22,36 L26,40 L7,56 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 L0,0 Z' },
  ];

  readonly katakana: SvgPath[] = [
    { d: 'M-13.5,7.5 L-13.5,-7.5 L-28.5,-7.5 L-28.5,7.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M1.5,7.5 L1.5,-7.5 L-13.5,-7.5 L-13.5,7.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M16.5,7.5 L16.5,-7.5 L1.5,-7.5 L1.5,7.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M-13.5,22.5 L-13.5,7.5 L-28.5,7.5 L-28.5,22.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M1.5,22.5 L1.5,7.5 L-13.5,7.5 L-13.5,22.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M16.5,22.5 L16.5,7.5 L1.5,7.5 L1.5,22.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M-13.5,37.5 L-13.5,22.5 L-28.5,22.5 L-28.5,37.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M1.5,37.5 L1.5,22.5 L-13.5,22.5 L-13.5,37.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M16.5,37.5 L16.5,22.5 L1.5,22.5 L1.5,37.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M-13.5,52.5 L-13.5,37.5 L-28.5,37.5 L-28.5,52.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M1.5,52.5 L1.5,37.5 L-13.5,37.5 L-13.5,52.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M16.5,52.5 L16.5,37.5 L1.5,37.5 L1.5,52.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M-28.5,7.5 L-28.5,-7.5 L-43.5,-7.5 L-43.5,7.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M-28.5,22.5 L-28.5,7.5 L-43.5,7.5 L-43.5,22.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M-28.5,37.5 L-28.5,22.5 L-43.5,22.5 L-43.5,37.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M-28.5,52.5 L-28.5,37.5 L-43.5,37.5 L-43.5,52.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M-43.5,7.5 L-43.5,-7.5 L-58.5,-7.5 L-58.5,7.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M-43.5,22.5 L-43.5,7.5 L-58.5,7.5 L-58.5,22.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M-43.5,37.5 L-43.5,22.5 L-58.5,22.5 L-58.5,37.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M-43.5,52.5 L-43.5,37.5 L-58.5,37.5 L-58.5,52.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M31.5,7.5 L31.5,-7.5 L16.5,-7.5 L16.5,7.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M31.5,22.5 L31.5,7.5 L16.5,7.5 L16.5,22.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M31.5,37.5 L31.5,22.5 L16.5,22.5 L16.5,37.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M31.5,52.5 L31.5,37.5 L16.5,37.5 L16.5,52.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M46.5,7.5 L46.5,-7.5 L31.5,-7.5 L31.5,7.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M46.5,22.5 L46.5,7.5 L31.5,7.5 L31.5,22.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M46.5,37.5 L46.5,22.5 L31.5,22.5 L31.5,37.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M46.5,52.5 L46.5,37.5 L31.5,37.5 L31.5,52.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M61.5,7.5 L61.5,-7.5 L46.5,-7.5 L46.5,7.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M61.5,22.5 L61.5,7.5 L46.5,7.5 L46.5,22.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M61.5,37.5 L61.5,22.5 L46.5,22.5 L46.5,37.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M61.5,52.5 L61.5,37.5 L46.5,37.5 L46.5,52.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M-58.5,7.5 L-58.5,-7.5 L-73.5,-7.5 L-73.5,7.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M-58.5,22.5 L-58.5,7.5 L-73.5,7.5 L-73.5,22.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M-58.5,37.5 L-58.5,22.5 L-73.5,22.5 L-73.5,37.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M-58.5,52.5 L-58.5,37.5 L-73.5,37.5 L-73.5,52.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M76.5,7.5 L76.5,-7.5 L61.5,-7.5 L61.5,7.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M76.5,22.5 L76.5,7.5 L61.5,7.5 L61.5,22.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M76.5,37.5 L76.5,22.5 L61.5,22.5 L61.5,37.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M76.5,52.5 L76.5,37.5 L61.5,37.5 L61.5,52.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M31.5,22.5 L61.5,22.5 L46.5,7.5 L16.5,7.5 L31.5,22.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
    { d: 'M61.5,7.5 L46.5,22.5 L61.5,22.5 L76.5,7.5 L61.5,7.5 Z', dataD: 'M0,0 L0,0 L0,0 L0,0 Z' },
  ];

  readonly textFills: SvgPath[] = [
    {
      id: 'a',
      d: 'M269.65,228.15v13.835l11.068,11.068h55.341l11.068-11.068v-35.971l-11.068-11.069h-52.575l-13.833,13.835h63.639v30.438 h-49.806v-8.301h27.671l13.835-13.837h-44.272L269.65,228.15z',
      dataD: 'M32,28 L230,28 L202,0 L4,0 L32,28 Z',
    },
    {
      id: 'n',
      d: 'M416.673,230.918l17.551,22.136h-15.155l0.01-17.759-22.136-32.022l-0.025,22.136h-13.835v-47.039l11.069-11.069h55.341l12.389,12.405L416.673,230.918z M375.459,217.082h33.663l6.077-8.321-45.937,0.019v8.301H375.459z',
    },
    { id: 'j', d: 'M477.176,208.782v44.271h-13.835v-44.271h-8.296l-13.84-13.835h58.107l-13.869,13.835H477.176z' },
    {
      id: 'm',
      d: 'M573.547,253.054l11.068-11.068v-47.04h-13.833v44.273h-21.598h-29.057v-44.273h-13.835v47.04l11.069,11.068H573.547z',
    },
    {
      id: 'e',
      d: 'M652.841,230.918l17.552,22.136h-15.155l0.01-17.76-22.136-32.021l-0.025,22.136h-13.835v-47.039l11.069-11.069h55.341l12.389,12.405L652.841,230.918z M611.627,217.082h33.663l6.077-8.321-45.938,0.019v8.301H611.627z',
    },
    {
      id: 'r',
      d: 'M754.85,239.219l-13.835,13.835h-52.573l-11.068-11.069v-35.971l11.068-11.069h55.341l11.068,11.069L754.85,239.219 L754.85,239.219z M741.015,208.782h-49.807v30.437l49.764-0.048L741.015,208.782z',
    },
  ];

  readonly outline: OutlineShape[] = [
    p('M269.65,228.15v13.834', 'line vert'),
    p('M283.484,194.945l-13.833,13.835', 'line vert'),
    p('M283.484,239.218v-8.301', 'line diag-right'),
    p('M269.65,241.984l11.068,11.068', 'line diag-left'),
    p('M280.717,217.081-11.067,11.07', 'line diag-right'),
    p('M336.059,194.945h-52.575', 'line hori'),
    p('M324.989,217.08h-44.272', 'line hori'),
    p('M283.484,230.917h27.67', 'line hori'),
    p('M333.29,239.218h-49.806', 'line hori'),
    p('M280.718,253.053h55.341', 'line hori'),
    p('M269.651,208.78h63.639', 'line hori'),
    p('M311.154,230.917l13.835-13.837', 'line diag-right'),
    p('M333.29,208.78v30.438', 'line vert'),
    p('M347.127,206.014l-11.068-11.069', 'line diag-left'),
    p('M336.059,253.053l11.068-11.068', 'line diag-right'),
    p('M347.127,241.984v-35.97', 'line vert'),
    l('355.428', '253.055', '355.428', '206.015', 'line vert'),
    l('369.262', '208.781', '369.262', '217.082', 'line vert'),
    l('355.428', '206.015', '366.497', '194.946', 'line vert'),
    l('369.263', '253.055', '355.428', '253.055', 'line hori'),
    l('369.263', '253.055', '369.273', '235.296', 'line vert'),
    l('369.273', '235.296', '396.943', '203.273', 'line diag-right'),
    l('369.263', '217.082', '409.122', '217.082', 'line hori'),
    l('409.122', '217.082', '415.199', '208.761', 'line diag-right'),
    l('415.199', '208.761', '369.262', '208.781', 'line hori'),
    l('416.673', '230.918', '434.224', '253.054', 'line diag-right'),
    l('434.224', '253.054', '419.069', '253.054', 'line hori'),
    l('419.069', '253.054', '419.079', '235.295', 'line vert'),
    l('419.079', '235.295', '396.943', '203.273', 'line diag-left'),
    l('396.943', '203.273', '396.918', '225.409', 'line vert'),
    l('396.918', '225.409', '383.083', '225.409', 'line hori'),
    l('383.083', '225.409', '383.083', '178.37', 'line vert'),
    l('383.083', '178.37', '394.152', '167.301', 'line diag-right'),
    l('394.152', '167.301', '449.493', '167.301', 'line hori'),
    l('449.493', '167.301', '461.882', '179.706', 'line diag-right'),
    l('461.882', '179.706', '416.673', '230.918', 'line diag-left'),
    l('369.262', '225.383', '409.122', '225.383', 'line hori'),
    l('463.341', '208.782', '463.341', '253.053', 'line vert'),
    l('463.341', '253.053', '477.176', '253.053', 'line hori'),
    l('477.176', '253.053', '477.176', '208.782', 'line vert'),
    l('463.341', '208.782', '455.045', '208.782', 'line hori'),
    l('455.045', '208.782', '441.205', '194.947', 'line diag-left'),
    l('441.205', '194.947', '499.312', '194.947', 'line hori'),
    l('499.312', '194.947', '485.443', '208.782', 'line diag-left'),
    l('485.443', '208.782', '477.176', '208.782', 'line hori'),
    p('M506.28,205.986v47.04', 'line vert'),
    p('M506.28,253.054l11.069,11.068', 'line diag-right'),
    p('M517.349,264.122h56.198', 'line hori'),
    p('M573.547,264.122l11.068-11.068', 'line diag-right'),
    p('M584.615,253.054v-47.04', 'line vert'),
    p('M584.615,206.014l-13.833,13.835', 'line diag-left'),
    p('M570.782,219.849v44.273', 'line vert'),
    p('M570.782,264.122h-21.598', 'line hori'),
    p('M549.184,264.122v-44.273', 'line vert'),
    p('M549.184,219.849h-29.057', 'line hori'),
    p('M520.127,219.849v44.273', 'line vert'),
    p('M520.127,264.122h-2.778', 'line hori'),
    p('M506.28,205.986l13.847,13.863', 'line diag-right'),
    p('M592.596,253.055v-47.04', 'line vert'),
    p('M592.596,206.015l11.069-11.069', 'line diag-right'),
    p('M603.665,194.946h55.341', 'line hori'),
    p('M659.006,194.946l12.389,12.405', 'line diag-right'),
    p('M671.395,207.351l-45.209,51.212', 'line diag-left'),
    p('M652.841,230.918l17.552,22.136', 'line diag-right'),
    p('M670.393,253.054h-15.155', 'line hori'),
    p('M655.238,253.054l0.01-17.76', 'line vert'),
    p('M655.248,235.294l-22.136-32.021', 'line diag-left'),
    p('M633.112,203.273l-0.025,22.136', 'line vert'),
    p('M633.087,225.409h-13.835', 'line hori'),
    p('M619.252,225.409v-47.039', 'line vert'),
    p('M619.252,178.37l-11.069,11.069', 'line diag-left'),
    p('M608.183,189.439h-15.587', 'line hori'),
    p('M578.761,217.082h33.663', 'line hori'),
    p('M612.424,217.082l6.077-8.321', 'line diag-right'),
    p('M618.501,208.761l-45.938,0.019', 'line hori'),
    p('M572.563,208.78v8.301', 'line vert'),
    p('M572.563,217.081h5.198', 'line hori'),
    p('M578.761,225.383h33.663', 'line hori'),
    p('M678.374,253.054h-52.573', 'line hori'),
    p('M625.801,253.054l-11.068-11.069', 'line diag-left'),
    p('M614.733,241.985v-35.971', 'line vert'),
    p('M614.733,206.014l11.068-11.069', 'line diag-right'),
    p('M625.801,194.945h55.341', 'line hori'),
    p('M681.142,194.945l11.068,11.069', 'line diag-right'),
    p('M692.21,206.014v33.205', 'line vert'),
    p('M692.21,239.219l-13.835,13.835', 'line diag-left'),
    p('M667.374,208.782h-49.807', 'line hori'),
    p('M617.567,208.782v30.437', 'line vert'),
    p('M617.567,239.219l49.764-0.048', 'line hori'),
    p('M667.331,239.171v-30.389', 'line vert'),
  ];

  ngAfterViewInit() {
    this.create_animation();
  }

  create_animation() {
    const logoAnimation = anime.timeline({
      direction: 'alternate',
      loop: true,
    });
    const timeline2 = anime.timeline({
      direction: 'alternate',
      loop: true,
    });
    timeline2.add({
      targets: '.stripes path',
      translateX: [-500, 0],
      opacity: { value: 1, duration: 100 },
      fill: '#F9C100',
      delay: (el: any, i: number) => 2000 + i * 75,
      duration: 2600,
      easing: 'easeOutExpo',
      offset: 0,
    });
    timeline2.add({
      targets: '.katakana path',
      translateX: [-1000, 0],
      fill: '#F9C100',
      delay: (el: any, i: number) => i * 20,
      duration: 800,
      easing: 'easeOutExpo',
      offset: 0,
    });
    timeline2.add({
      targets: '.text-fills path',
      opacity: [0, 1],
      fill: '#FFFFFF',
      delay: (el: any, i: number) => 3400 + i * 120,
      duration: 800,
      easing: 'easeOutExpo',
      offset: 0,
    });
    timeline2.add({
      targets: '.line',
      strokeDashoffset: [anime.setDashoffset, 0],
      stroke: '#000000',
      delay: (el: any, i: number) => 2500 + i * 25,
      duration: 800,
      easing: 'easeInOutSine',
      direction: 'alternate',
      loop: false,
      offset: 0,
    });
  }
}
