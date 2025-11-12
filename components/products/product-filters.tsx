'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { ChevronDown, X } from 'lucide-react'

const colors = [
  'Marine', 'Zand', 'Saliegroen', 'Ivoor', 'Terracotta', 
  'Nachtblauw', 'Antraciet', 'Steenrood', 'Hemelblauw', 
  'Geel', 'Aqua', 'Navy/Crème', 'Olijf/Crème'
]

const sizes = ['70×140 cm', '80×160 cm', '90×170 cm', '95×175 cm', '100×180 cm', '100×200 cm']

const features = ['Extra dik', 'Sneldrogend', 'Lichtgewicht', 'Hotelkwaliteit', 'Luxe']

export function ProductFilters() {
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([20, 60])
  
  const [isColorsOpen, setIsColorsOpen] = useState(true)
  const [isSizesOpen, setIsSizesOpen] = useState(true)
  const [isPriceOpen, setIsPriceOpen] = useState(true)
  const [isFeaturesOpen, setIsFeaturesOpen] = useState(true)

  const handleColorChange = (color: string, checked: boolean) => {
    if (checked) {
      setSelectedColors([...selectedColors, color])
    } else {
      setSelectedColors(selectedColors.filter(c => c !== color))
    }
  }

  const handleSizeChange = (size: string, checked: boolean) => {
    if (checked) {
      setSelectedSizes([...selectedSizes, size])
    } else {
      setSelectedSizes(selectedSizes.filter(s => s !== size))
    }
  }

  const handleFeatureChange = (feature: string, checked: boolean) => {
    if (checked) {
      setSelectedFeatures([...selectedFeatures, feature])
    } else {
      setSelectedFeatures(selectedFeatures.filter(f => f !== feature))
    }
  }

  const clearAllFilters = () => {
    setSelectedColors([])
    setSelectedSizes([])
    setSelectedFeatures([])
    setPriceRange([20, 60])
  }

  const hasActiveFilters = selectedColors.length > 0 || selectedSizes.length > 0 || 
    selectedFeatures.length > 0 || priceRange[0] !== 20 || priceRange[1] !== 60

  const getColorStyle = (color: string) => ({
    backgroundColor: 
      color === 'Marine' ? '#1e3a8a' :
      color === 'Zand' ? '#ede7dc' :
      color === 'Saliegroen' ? '#84cc16' :
      color === 'Ivoor' ? '#f5f5dc' :
      color === 'Terracotta' ? '#e2725b' :
      color === 'Nachtblauw' ? '#1e1b4b' :
      color === 'Navy/Crème' ? '#1e3a8a' :
      color === 'Olijf/Crème' ? '#84a134' :
      color === 'Antraciet' ? '#374151' :
      color === 'Steenrood' ? '#dc2626' :
      color === 'Hemelblauw' ? '#3b82f6' :
      color === 'Geel' ? '#fbbf24' :
      color === 'Aqua' ? '#06b6d4' : '#6b7280'
  })

  return (
    <div className="space-y-6">
      {/* Active Filters */}
      {hasActiveFilters && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex justify-between items-center">
              <CardTitle className="text-sm">Actieve filters</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="text-xs h-6 px-2"
              >
                <X className="h-3 w-3 mr-1" />
                Wissen
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-1">
              {selectedColors.map(color => (
                <Button
                  key={color}
                  variant="secondary"
                  size="sm"
                  onClick={() => handleColorChange(color, false)}
                  className="h-6 px-2 text-xs"
                >
                  {color}
                  <X className="h-3 w-3 ml-1" />
                </Button>
              ))}
              {selectedSizes.map(size => (
                <Button
                  key={size}
                  variant="secondary"
                  size="sm"
                  onClick={() => handleSizeChange(size, false)}
                  className="h-6 px-2 text-xs"
                >
                  {size}
                  <X className="h-3 w-3 ml-1" />
                </Button>
              ))}
              {selectedFeatures.map(feature => (
                <Button
                  key={feature}
                  variant="secondary"
                  size="sm"
                  onClick={() => handleFeatureChange(feature, false)}
                  className="h-6 px-2 text-xs"
                >
                  {feature}
                  <X className="h-3 w-3 ml-1" />
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Prijs Filter */}
      <Card>
        <Collapsible open={isPriceOpen} onOpenChange={setIsPriceOpen}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="flex justify-between items-center">
                <CardTitle className="text-sm">Prijs</CardTitle>
                <ChevronDown className={`h-4 w-4 transition-transform ${isPriceOpen ? 'rotate-180' : ''}`} />
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent>
              <div className="space-y-4">
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={60}
                  min={20}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>€{priceRange[0]}</span>
                  <span>€{priceRange[1]}</span>
                </div>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Kleur Filter */}
      <Card>
        <Collapsible open={isColorsOpen} onOpenChange={setIsColorsOpen}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="flex justify-between items-center">
                <CardTitle className="text-sm">Kleur</CardTitle>
                <ChevronDown className={`h-4 w-4 transition-transform ${isColorsOpen ? 'rotate-180' : ''}`} />
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent>
              <div className="space-y-3">
                {colors.map((color) => (
                  <div key={color} className="flex items-center space-x-3">
                    <Checkbox
                      id={`color-${color}`}
                      checked={selectedColors.includes(color)}
                      onCheckedChange={(checked) => handleColorChange(color, !!checked)}
                    />
                    <div
                      className="w-4 h-4 rounded-full border"
                      style={getColorStyle(color)}
                    />
                    <Label
                      htmlFor={`color-${color}`}
                      className="text-sm font-normal cursor-pointer flex-1"
                    >
                      {color}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Maat Filter */}
      <Card>
        <Collapsible open={isSizesOpen} onOpenChange={setIsSizesOpen}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="flex justify-between items-center">
                <CardTitle className="text-sm">Maat</CardTitle>
                <ChevronDown className={`h-4 w-4 transition-transform ${isSizesOpen ? 'rotate-180' : ''}`} />
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent>
              <div className="space-y-3">
                {sizes.map((size) => (
                  <div key={size} className="flex items-center space-x-3">
                    <Checkbox
                      id={`size-${size}`}
                      checked={selectedSizes.includes(size)}
                      onCheckedChange={(checked) => handleSizeChange(size, !!checked)}
                    />
                    <Label
                      htmlFor={`size-${size}`}
                      className="text-sm font-normal cursor-pointer flex-1"
                    >
                      {size}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Eigenschappen Filter */}
      <Card>
        <Collapsible open={isFeaturesOpen} onOpenChange={setIsFeaturesOpen}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="flex justify-between items-center">
                <CardTitle className="text-sm">Eigenschappen</CardTitle>
                <ChevronDown className={`h-4 w-4 transition-transform ${isFeaturesOpen ? 'rotate-180' : ''}`} />
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent>
              <div className="space-y-3">
                {features.map((feature) => (
                  <div key={feature} className="flex items-center space-x-3">
                    <Checkbox
                      id={`feature-${feature}`}
                      checked={selectedFeatures.includes(feature)}
                      onCheckedChange={(checked) => handleFeatureChange(feature, !!checked)}
                    />
                    <Label
                      htmlFor={`feature-${feature}`}
                      className="text-sm font-normal cursor-pointer flex-1"
                    >
                      {feature}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>
    </div>
  )
}