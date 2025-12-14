import React from 'react'
import PropertyDetailsBanner from '../components/propertyDetsilsPage/PropertyDetailsBanner'
import PropertyDetailsBannerTwo from '../components/propertyDetsilsPage/PropertyDetailsBannerTwo'
import PropertyDiscription from '../components/propertyDetsilsPage/PropertyDiscription'
import PropertyDiscriptionGallery from '../components/propertyDetsilsPage/PropertyDiscriptionGallery'
import PropertyDetailsAmenities from '../components/propertyDetsilsPage/PropertyDetailsAmenities'
import PropertyLocation from '../components/propertyDetsilsPage/PropertyLocation'
import PropertyDetailsFloor from '../components/propertyDetsilsPage/PropertyDetailsFloor'
import PropertyDetailsRelated from '../components/propertyDetsilsPage/PropertyDetailsRelated'
import PropertyDetailsVideo from '../components/propertyDetsilsPage/PropertyDetailsVideo'
import PropertyDetailsReview from '../components/propertyDetsilsPage/PropertyDetailsReview'
import PropertyReviewFrom from '../components/propertyDetsilsPage/PropertyReviewFrom'

const PropertyDetails = () => {
  return (
   <>
   <PropertyDetailsBanner/>
   <PropertyDetailsBannerTwo/>
   <PropertyDiscription/>
   <PropertyDiscriptionGallery/>
   <PropertyDetailsAmenities/>
   <PropertyLocation/>
   <PropertyDetailsFloor/>
   <PropertyDetailsVideo/>
   <PropertyDetailsReview/>
   <PropertyReviewFrom/>
   <PropertyDetailsRelated/>
   </>
  )
}

export default PropertyDetails